/**
 * npm run check:paths -- [base-ref]   (default base: origin/main)
 *
 * Fails if the current branch changes anything outside the content area.
 * Used by CI on agent pull requests: the agent may only touch content/ and
 * public/images/.
 */
import { execFileSync } from "node:child_process";

const ALLOWED = [/^content\//, /^public\/images\//];

const base = process.argv[2] ?? "origin/main";
const out = execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { encoding: "utf8" });
const changed = out.split("\n").filter(Boolean);
const blocked = changed.filter((f) => !ALLOWED.some((re) => re.test(f)));

if (blocked.length) {
  console.error("✗ changes outside content/ and public/images/ are not allowed:");
  for (const f of blocked) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`✓ ${changed.length} changed file(s), all inside content/ or public/images/`);
