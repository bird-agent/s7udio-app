/**
 * npm run images -- <file-or-folder> [more...] [--name base-name] [--width 2400]
 *
 * Converts images to optimized WebP in public/images/:
 *  - applies EXIF orientation, then strips ALL metadata (EXIF, GPS, camera)
 *  - resizes down to --width (default 2400px), never upscales
 *  - names the output in lowercase-with-hyphens; never overwrites (adds -2, -3…)
 * Prints the path to use in content JSON (e.g. /images/new-project.webp).
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.join(process.cwd(), "public/images");
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff", ".heic", ".heif", ".gif"]);
const MAX_INPUT_BYTES = 40 * 1024 * 1024;

function parseArgs(argv: string[]) {
  const inputs: string[] = [];
  let name: string | undefined;
  let width = 2400;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--name") name = argv[++i];
    else if (argv[i] === "--width") width = Number(argv[++i]);
    else inputs.push(argv[i]);
  }
  if (!inputs.length || !Number.isFinite(width) || width < 200) {
    console.error("usage: npm run images -- <file-or-folder> [...] [--name base-name] [--width 2400]");
    process.exit(1);
  }
  return { inputs, name, width };
}

function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "image"
  );
}

function uniqueOut(base: string) {
  let candidate = `${base}.webp`;
  for (let n = 2; fs.existsSync(path.join(OUT_DIR, candidate)); n++) candidate = `${base}-${n}.webp`;
  return candidate;
}

function expand(inputs: string[]): string[] {
  return inputs.flatMap((p) => {
    if (!fs.existsSync(p)) {
      console.error(`✗ not found: ${p}`);
      process.exitCode = 1;
      return [];
    }
    if (fs.statSync(p).isDirectory()) {
      return fs
        .readdirSync(p)
        .sort()
        .map((f) => path.join(p, f))
        .filter((f) => EXTENSIONS.has(path.extname(f).toLowerCase()));
    }
    return [p];
  });
}

async function main() {
  const { inputs, name, width } = parseArgs(process.argv.slice(2));
  const files = expand(inputs);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const [i, file] of files.entries()) {
    if (!EXTENSIONS.has(path.extname(file).toLowerCase())) {
      console.error(`✗ unsupported file type: ${file}`);
      process.exitCode = 1;
      continue;
    }
    if (fs.statSync(file).size > MAX_INPUT_BYTES) {
      console.error(`✗ file too large (>40MB): ${file}`);
      process.exitCode = 1;
      continue;
    }
    const base = name ? (files.length > 1 ? `${slugify(name)}-${i + 1}` : slugify(name)) : slugify(path.parse(file).name);
    const outName = uniqueOut(base);
    try {
      const info = await sharp(file, { animated: false })
        .rotate() // bake EXIF orientation in before metadata is dropped
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(OUT_DIR, outName)); // sharp drops metadata unless asked to keep it
      console.log(`✓ /images/${outName}  (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`);
    } catch (e) {
      console.error(`✗ could not convert ${file}: ${(e as Error).message}`);
      process.exitCode = 1;
    }
  }
}

main();
