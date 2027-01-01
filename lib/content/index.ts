import fs from "node:fs";
import path from "node:path";
import type { z } from "zod";
import {
  RESERVED_SLUGS,
  caseSchema,
  pageSchema,
  siteSchema,
  slugSchema,
  type Case,
  type Page,
  type Site,
} from "./schemas";

/**
 * Reads and validates everything under content/. Runs at build time only
 * (server components, generateStaticParams) and from scripts/validate.ts.
 */

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");
const PUBLIC_DIR = path.join(ROOT, "public");

export type ContentError = { file: string; message: string };

type Loaded = { site: Site | null; cases: Case[]; pages: Page[]; errors: ContentError[] };

const rel = (p: string) => path.relative(ROOT, p);

function formatIssues(error: z.ZodError): string[] {
  return error.issues.map((i) => {
    const where = i.path.length ? i.path.join(".") : "(root)";
    return `${where}: ${i.message}`;
  });
}

function readJson(file: string, errors: ContentError[]): unknown {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    errors.push({ file: rel(file), message: `invalid JSON — ${(e as Error).message}` });
    return undefined;
  }
}

function parseFile<S extends z.ZodType>(file: string, schema: S, errors: ContentError[]): z.infer<S> | null {
  const raw = readJson(file, errors);
  if (raw === undefined) return null;
  const result = schema.safeParse(raw);
  if (!result.success) {
    for (const m of formatIssues(result.error)) errors.push({ file: rel(file), message: m });
    return null;
  }
  return result.data;
}

function listJson(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith("."))
    .sort()
    .map((f) => path.join(dir, f));
}

function slugFromFile(file: string, errors: ContentError[]): string | null {
  if (!file.endsWith(".json")) {
    errors.push({ file: rel(file), message: "only .json files are allowed in this folder" });
    return null;
  }
  const slug = path.basename(file, ".json");
  const ok = slugSchema.safeParse(slug);
  if (!ok.success) {
    errors.push({ file: rel(file), message: `file name: ${ok.error.issues[0].message}` });
    return null;
  }
  return slug;
}

/** Collects every image path and link used in the content, for cross-checks. */
function collectRefs(site: Site | null, cases: Case[], pages: Page[]) {
  const images: { file: string; src: string }[] = [];
  const links: { file: string; href: string }[] = [];
  const siteFile = "content/site.json";

  if (site) {
    links.push(...site.nav.map((l) => ({ file: siteFile, href: l.href })));
    links.push(...site.footer.links.map((l) => ({ file: siteFile, href: l.href })));
    links.push({ file: siteFile, href: site.footer.ctaButton.href });
    for (const c of site.contact.cards) if (c.href) links.push({ file: siteFile, href: c.href });
  }
  for (const c of cases) images.push({ file: `content/cases/${c.slug}.json`, src: c.cover });
  for (const p of pages) {
    const file = `content/pages/${p.slug}.json`;
    for (const s of p.sections) {
      if (s.type === "hero") {
        if (s.image) images.push({ file, src: s.image });
        if (s.cta) links.push({ file, href: s.cta.href });
      }
      if (s.type === "image") images.push({ file, src: s.src });
      if (s.type === "gallery") images.push(...s.images.map((i) => ({ file, src: i.src })));
      if (s.type === "cta") links.push({ file, href: s.button.href });
    }
  }
  return { images, links };
}

// Marks a fact the owner has not provided yet: [PENDENTE], or with a note, [PENDENTE: price].
// Allowed in hidden drafts only.
const PLACEHOLDER = /\[\s*PENDENTE\b[^\]]*\]/i;

/** Returns the path of every text that still has the placeholder (e.g. "sections.0.title"). */
function findPlaceholders(value: unknown, where = ""): string[] {
  if (typeof value === "string") return PLACEHOLDER.test(value) ? [where] : [];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, v]) => findPlaceholders(v, where ? `${where}.${key}` : key));
}

export function loadContent(): Loaded {
  const errors: ContentError[] = [];

  const site = parseFile(path.join(CONTENT_DIR, "site.json"), siteSchema, errors);

  const cases: Case[] = [];
  for (const file of listJson(path.join(CONTENT_DIR, "cases"))) {
    const slug = slugFromFile(file, errors);
    if (!slug) continue;
    const data = parseFile(file, caseSchema, errors);
    if (data) cases.push({ ...data, slug });
  }
  cases.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

  const pages: Page[] = [];
  for (const file of listJson(path.join(CONTENT_DIR, "pages"))) {
    const slug = slugFromFile(file, errors);
    if (!slug) continue;
    if (RESERVED_SLUGS.includes(slug)) {
      errors.push({ file: rel(file), message: `"${slug}" is a reserved route; choose another file name` });
      continue;
    }
    const data = parseFile(file, pageSchema, errors);
    if (data) pages.push({ ...data, slug });
  }

  const visibleCases = cases.filter((c) => !c.hidden);
  const visiblePages = pages.filter((p) => !p.hidden);
  if (cases.length > 0 && visibleCases.length === 0) {
    errors.push({ file: "content/cases", message: "at least one case must be visible (hidden: false)" });
  }

  // Published content can't have [PENDENTE]. site.json has no "hidden": it is always published.
  for (const where of findPlaceholders(site)) {
    errors.push({ file: "content/site.json", message: `${where}: contains [PENDENTE]; site.json is always published` });
  }
  const published = [
    ...visibleCases.map((c) => ({ file: `content/cases/${c.slug}.json`, data: c })),
    ...visiblePages.map((p) => ({ file: `content/pages/${p.slug}.json`, data: p })),
  ];
  for (const { file, data } of published) {
    for (const where of findPlaceholders(data)) {
      errors.push({ file, message: `${where}: contains [PENDENTE]; fill in the fact or set "hidden": true` });
    }
  }

  // Cross-checks: local images must exist, internal links must point to a published route.
  const routes = new Set([
    "/",
    "/work",
    "/contact",
    ...visibleCases.map((c) => `/work/${c.slug}`),
    ...visiblePages.map((p) => `/${p.slug}`),
  ]);
  const { images, links } = collectRefs(site, cases, pages);
  for (const { file, src } of images) {
    if (src.startsWith("/") && !fs.existsSync(path.join(PUBLIC_DIR, src))) {
      errors.push({ file, message: `image not found: public${src} (run npm run images first)` });
    }
  }
  for (const { file, href } of links) {
    if (!href.startsWith("/")) continue;
    const route = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    if (!routes.has(route)) {
      errors.push({ file, message: `link points to a page that does not exist or is hidden: ${href}` });
    }
  }

  return { site, cases: visibleCases, pages: visiblePages, errors };
}

let cached: Loaded | null = null;

function load(): { site: Site; cases: Case[]; pages: Page[] } {
  if (!cached || process.env.NODE_ENV === "development") cached = loadContent();
  const { site, errors } = cached;
  if (errors.length || !site) {
    const lines = errors.map((e) => `  ${e.file} → ${e.message}`).join("\n");
    throw new Error(`Invalid content (run npm run validate):\n${lines}`);
  }
  return { ...cached, site };
}

export const getSite = (): Site => load().site;
export const getCases = (): Case[] => load().cases;
export const getCase = (slug: string): Case | undefined => load().cases.find((c) => c.slug === slug);
export const getPages = (): Page[] => load().pages;
export const getPage = (slug: string): Page | undefined => load().pages.find((p) => p.slug === slug);
