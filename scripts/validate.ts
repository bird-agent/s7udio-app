/**
 * npm run validate — checks every file in content/ (and the skill examples)
 * against lib/content/schemas.ts, plus cross-checks (images exist, internal
 * links point to published pages). Exit code 1 on any error.
 */
import fs from "node:fs";
import path from "node:path";
import { loadContent } from "../lib/content";
import { pageSchema, caseSchema } from "../lib/content/schemas";

const { site, cases, pages, errors } = loadContent();

// The agent copies from these examples, so they must stay valid too.
const examplesDir = path.join(process.cwd(), ".claude/skills/update-content/examples");
if (fs.existsSync(examplesDir)) {
  for (const f of fs.readdirSync(examplesDir).filter((f) => f.endsWith(".json"))) {
    const schema = f.startsWith("case") ? caseSchema : pageSchema;
    const raw = JSON.parse(fs.readFileSync(path.join(examplesDir, f), "utf8"));
    const res = schema.safeParse(raw);
    if (!res.success) {
      for (const i of res.error.issues) {
        errors.push({ file: `.claude/skills/update-content/examples/${f}`, message: `${i.path.join(".")}: ${i.message}` });
      }
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} content error(s):\n`);
  for (const e of errors) console.error(`  ${e.file}\n    → ${e.message}\n`);
  process.exit(1);
}

console.log(
  `✓ content valid — site "${site?.name}", ${cases.length} published case(s), ${pages.length} published page(s)`,
);
