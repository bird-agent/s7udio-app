import { z } from "zod";

/**
 * Content schemas — the contract between the site and anyone editing content
 * (humans or the AI agent). Every file in content/ is validated against these
 * at build time and by `npm run validate`.
 */

// Remote hosts allowed by next.config.mjs (images.remotePatterns). Keep in sync.
export const REMOTE_IMAGE_HOSTS = ["images.unsplash.com", "res.cloudinary.com"];

// Top-level routes that a page slug may never take.
export const RESERVED_SLUGS = ["work", "contact", "api", "images", "logos", "_next"];

export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "use lowercase letters, numbers and hyphens (e.g. new-project)");

const text = (max: number) => z.string().trim().min(1, "cannot be empty").max(max, `max ${max} characters`);

export const imageSrcSchema = z
  .string()
  .refine(
    (s) =>
      /^\/images\/[a-z0-9][a-z0-9-]*\.(webp|svg)$/.test(s) ||
      REMOTE_IMAGE_HOSTS.some((h) => s.startsWith(`https://${h}/`)),
    `must be /images/<name>.webp (created with npm run images) or https:// on ${REMOTE_IMAGE_HOSTS.join(", ")}`,
  );

export const hrefSchema = z
  .string()
  .refine(
    (s) => s.startsWith("/") || s.startsWith("https://") || s.startsWith("mailto:") || s.startsWith("tel:"),
    "must start with /, https://, mailto: or tel:",
  );

export const linkSchema = z.strictObject({ label: text(40), href: hrefSchema });

/* ───────────── site.json ───────────── */

export const contactCardSchema = z
  .strictObject({
    icon: z.enum(["calendar", "person", "write", "phone"]),
    label: text(40),
    // booking → site.bookingUrl, email → site.email, phone → site.phone, link → href
    action: z.enum(["booking", "email", "phone", "link"]),
    href: hrefSchema.optional(),
    // When set, the card shows this hint instead of the email/phone value.
    hint: text(80).optional(),
  })
  .refine((c) => (c.action === "link") === Boolean(c.href), {
    message: 'href is required when action is "link" and not allowed otherwise',
    path: ["href"],
  });

export const siteSchema = z.strictObject({
  name: text(30),
  logo: z.strictObject({ src: z.string().startsWith("/"), alt: text(60) }),
  seo: z.strictObject({ title: text(70), description: text(200) }),
  email: z.email(),
  phone: z.strictObject({ display: text(30), href: z.string().regex(/^tel:\+?[0-9]+$/, "use tel:+5521...") }),
  bookingUrl: z.url({ protocol: /^https$/ }),
  nav: z.array(linkSchema).min(1).max(6),
  work: z.strictObject({ metaTitle: text(70) }),
  caseDetail: z.strictObject({ nextLabel: text(30) }),
  contact: z.strictObject({
    metaTitle: text(70),
    heading: text(80),
    intro: text(300),
    cards: z.array(contactCardSchema).min(1).max(8),
  }),
  footer: z.strictObject({
    ctaTitle: text(80),
    ctaText: text(300),
    ctaButton: linkSchema,
    pitchLabel: text(40),
    links: z.array(linkSchema).max(8),
  }),
});

/* ───────────── content/cases/<slug>.json ───────────── */

export const caseSchema = z.strictObject({
  order: z.number().int().min(0), // grid position, ascending
  title: text(40),
  tagline: text(120),
  cover: imageSrcSchema, // REQUIRED — the card IS the image
  coverAlt: text(160).optional(),
  body: z.array(text(1200)).min(1).max(12),
  hidden: z.boolean().optional(), // true = not published (kept as draft)
});

/* ───────────── content/pages/<slug>.json ───────────── */

const heroSection = z.strictObject({
  type: z.literal("hero"),
  eyebrow: text(60).optional(),
  title: text(100),
  text: text(400).optional(),
  image: imageSrcSchema.optional(),
  imageAlt: text(160).optional(),
  cta: linkSchema.optional(),
});

const textSection = z.strictObject({
  type: z.literal("text"),
  title: text(100).optional(),
  paragraphs: z.array(text(1500)).min(1).max(20),
});

const imageSection = z.strictObject({
  type: z.literal("image"),
  src: imageSrcSchema,
  alt: text(160),
  caption: text(200).optional(),
  aspect: z.enum(["16/9", "21/9", "4/3", "3/2", "1/1"]).default("16/9"),
});

const gallerySection = z.strictObject({
  type: z.literal("gallery"),
  title: text(100).optional(),
  columns: z.union([z.literal(2), z.literal(3)]).default(2),
  images: z.array(z.strictObject({ src: imageSrcSchema, alt: text(160) })).min(2).max(24),
});

const ctaSection = z.strictObject({
  type: z.literal("cta"),
  title: text(100),
  text: text(300).optional(),
  button: linkSchema,
});

const caseGridSection = z.strictObject({
  type: z.literal("case-grid"),
  title: text(100).optional(),
  limit: z.number().int().min(1).max(24).optional(),
});

export const sectionSchema = z.discriminatedUnion("type", [
  heroSection,
  textSection,
  imageSection,
  gallerySection,
  ctaSection,
  caseGridSection,
]);

export const pageSchema = z.strictObject({
  title: text(70), // Page name only (e.g. "About"); the site name is appended automatically, so never include it.
  description: text(200),
  hidden: z.boolean().optional(), // true = not published. Nav links live in site.json "nav".
  sections: z.array(sectionSchema).min(1).max(30),
});

export type Site = z.infer<typeof siteSchema>;
export type ContactCard = z.infer<typeof contactCardSchema>;
export type CaseData = z.infer<typeof caseSchema>;
export type Case = CaseData & { slug: string };
export type Section = z.infer<typeof sectionSchema>;
export type PageData = z.infer<typeof pageSchema>;
export type Page = PageData & { slug: string };
