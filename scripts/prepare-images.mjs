// Makes web-ready copies of the section photos for the site.
//
//   node scripts/prepare-images.mjs "<the Images folder>"
//
// Originals are never changed. For each section below it writes, in images/<section>/:
//   banner.webp          the full-width hero banner
//   logo.webp            (some sections) the logo shown on the right of the banner
//   <gallery>/NN-name.webp   the photos of each gallery
// and images/home/portrait.webp, the square photo beside the Home page intro,
// and images/site/logo.webp, the logo in the menu.
// Copies are turned the right way up, shrunk to at most 2400px and saved as WebP.
// The site build then makes the small sizes each screen needs from these copies.

import { readdir, mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) {
  console.error('Usage: node scripts/prepare-images.mjs "<Images folder>"');
  process.exit(1);
}

// A gallery is either a folder (every photo in it) or a list of files.
const range = (pattern, from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => pattern.replace("#", String(from + i)));

const sections = {
  "token-of-gratitude": {
    banner: "token-of-gratitude/ToGBanner/TokenOfGratitudeCoverImg.jpg",
    galleries: {
      gallery: { folder: "token-of-gratitude/Gallery" },
      kit: { folder: "token-of-gratitude/kit" },
      cacao: { folder: "token-of-gratitude/cacao" },
    },
  },
  hideas: {
    banner: "hideas/HideasBanner1.jpg",
    galleries: { gallery: { folder: "hideas/hideas-gallery" } },
  },
  artery: {
    banner: "artery/arteryBanner.jpg",
    logo: "artery/arteryLogo.png",
    // Black lettering on a transparent background: turned white so it shows on the dark site.
    lightLogo: true,
    galleries: { gallery: { files: range("artery/artery#.jpg", 2, 7) } },
  },
  boobyball: {
    banner: "boobie-ball/BoobieBallBanner1.jpg",
    galleries: { gallery: { files: range("boobie-ball/boobie#.jpg", 2, 7) } },
  },
  "camp-pursuit": {
    banner: "camp-pursuit/SummerCampBanner.jpg",
    galleries: { gallery: { files: range("camp-pursuit/SummerCamp#.JPG", 1, 7) } },
  },
  "dance-on-cancer": {
    banner: "dance-on-cancer/dance-on-cancer/Banner/DanceCancerGrave1.jpg",
    logo: "dance-on-cancer/dance-on-cancer/DOCG_logo/DOCGlogo.png",
    galleries: { gallery: { folder: "dance-on-cancer/dance-on-cancer/Relay For Life" } },
  },
  "field-trip": {
    banner: "field-trip/TopBannerEvents.jpg",
    logo: "field-trip/PursuitLogo.png",
    galleries: { gallery: { folder: "field-trip/pursuit-events" } },
  },
  "live-stream": {
    banner: "live-stream/BroadcastBanner2.jpg",
    galleries: { gallery: { files: range("live-stream/live#.jpg", 1, 6) } },
  },
  "soho-house": {
    banner: "soho-house/soho-house-banner-logo.jpg",
    galleries: { gallery: { files: ["soho-house/sohohouse-1.jpg", "soho-house/sohohouse-2.jpg"] } },
  },
  "union-summer": {
    banner: "union-summer/UnionSummerBanner.jpg",
    galleries: { gallery: { files: range("union-summer/Union-#.jpg", 1, 4) } },
  },
};

const PHOTO = /\.(jpe?g|png|webp|tiff?|heic)$/i;
const MAX = 2400;
const out = path.resolve(import.meta.dirname, "..", "images");
const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

const slug = (name) =>
  name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "photo";

let totalIn = 0;
let totalOut = 0;
const missing = [];

async function convert(file, target, { quality = 82, lossless = false, light = false } = {}) {
  const from = path.join(source, file);
  try {
    let image = sharp(from, { failOn: "none" });
    if (light) image = image.negate({ alpha: false });
    await image
      .rotate()
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .webp(lossless ? { lossless: true } : { quality })
      .toFile(target);
    totalIn += (await stat(from)).size;
    totalOut += (await stat(target)).size;
    return true;
  } catch (err) {
    missing.push(`${file} (${err.message})`);
    return false;
  }
}

for (const [section, plan] of Object.entries(sections)) {
  const dest = path.join(out, section);
  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });

  await convert(plan.banner, path.join(dest, "banner.webp"), { quality: 90 });
  // Logos stay transparent (lossless WebP with alpha), never JPG.
  if (plan.logo) await convert(plan.logo, path.join(dest, "logo.webp"), { lossless: true, light: plan.lightLogo });

  const counts = [];
  for (const [name, gallery] of Object.entries(plan.galleries)) {
    const dir = path.join(dest, name);
    await mkdir(dir, { recursive: true });
    const files = gallery.files ?? [];
    if (gallery.folder) {
      const names = (await readdir(path.join(source, gallery.folder)).catch(() => []))
        .filter((n) => PHOTO.test(n))
        .sort(byName);
      for (const n of names) files.push(path.join(gallery.folder, n));
    }
    let i = 0;
    for (const file of files) {
      const name = `${String(i + 1).padStart(2, "0")}-${slug(path.basename(file))}.webp`;
      if (await convert(file, path.join(dir, name))) i++;
    }
    counts.push(`${name} ${i}`);
  }
  console.log(`${section}: banner${plan.logo ? " + logo" : ""}, ${counts.join(", ")}`);
}

// The square portrait next to the Home page intro: cropped around Victory.
{
  const file = "selfie/SuitsMe2.jpg";
  const dest = path.join(out, "home");
  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });
  try {
    await sharp(path.join(source, file))
      .rotate()
      .extract({ left: 230, top: 0, width: 630, height: 630 })
      .webp({ quality: 88 })
      .toFile(path.join(dest, "portrait.webp"));
    console.log("home: square portrait from " + file);
  } catch (err) {
    missing.push(`${file} (${err.message})`);
  }
}

// The logo in the menu: empty transparent edges trimmed off.
{
  const file = "my-logos/VictoryBattleLogo.PNG";
  const dest = path.join(out, "site");
  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });
  try {
    await sharp(path.join(source, file))
      .trim()
      .webp({ quality: 92, alphaQuality: 100 })
      .toFile(path.join(dest, "logo.webp"));
    console.log("site: menu logo from " + file);
  } catch (err) {
    missing.push(`${file} (${err.message})`);
  }
}

const mb = (b) => (b / 1024 / 1024).toFixed(1);
console.log(`\n${mb(totalIn)} MB of originals -> ${mb(totalOut)} MB of web copies`);
if (missing.length) {
  console.log("\nCould not use:");
  for (const m of missing) console.log("  " + m);
  process.exitCode = 1;
}
