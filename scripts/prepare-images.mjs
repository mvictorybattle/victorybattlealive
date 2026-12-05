// Makes web-ready copies of the section photos for the site.
//
//   node scripts/prepare-images.mjs "<folder with one subfolder per section>"
//
// Originals are never changed. Each copy is turned the right way up, shrunk to
// at most 2400px on its longest side and saved as WebP in images/<section>/.
// The site build then makes the small gallery sizes from these copies.

import { readdir, mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) {
  console.error('Usage: node scripts/prepare-images.mjs "<source folder>"');
  process.exit(1);
}

// section on the site -> folders (inside the source) whose photos it uses
const sections = {
  "token-of-gratitude": ["token-of-gratitude"],
  hideas: ["hideas"],
  artery: ["artery"],
  "field-trip": ["field-trip", "field-trip/pursuit-events"],
  "camp-pursuit": ["camp-pursuit"],
  boobyball: ["boobie-ball"],
  "dance-on-cancer": ["dance-on-cancer", "dance-on-cancer/dance-on-cancer/Relay For Life"],
  "union-summer": ["union-summer"],
  "soho-house": ["soho-house"],
  "live-stream": ["live-stream"],
};

const PHOTO = /\.(jpe?g|png|webp|tiff?|heic)$/i;
const MAX = 2400;
const out = path.resolve(import.meta.dirname, "..", "images");

const slug = (name) =>
  name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "photo";

let totalIn = 0;
let totalOut = 0;

for (const [section, folders] of Object.entries(sections)) {
  const dest = path.join(out, section);
  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });

  const files = [];
  for (const folder of folders) {
    const dir = path.join(source, folder);
    const names = (await readdir(dir).catch(() => []))
      .filter((n) => PHOTO.test(n))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
    for (const n of names) files.push(path.join(dir, n));
  }

  const used = new Set();
  let i = 0;
  for (const file of files) {
    i++;
    let name = `${String(i).padStart(2, "0")}-${slug(path.basename(file))}`;
    while (used.has(name)) name += "-2";
    used.add(name);
    const target = path.join(dest, `${name}.webp`);
    try {
      await sharp(file, { failOn: "none" })
        .rotate()
        .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(target);
      totalIn += (await stat(file)).size;
      totalOut += (await stat(target)).size;
    } catch (err) {
      console.warn(`  skipped ${file}: ${err.message}`);
      used.delete(name);
    }
  }
  console.log(`${section}: ${used.size} photos`);
}

const mb = (b) => (b / 1024 / 1024).toFixed(1);
console.log(`\n${mb(totalIn)} MB of originals -> ${mb(totalOut)} MB of web copies`);
