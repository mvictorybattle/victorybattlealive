import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

// Every picture under images/, made by scripts/prepare-images.mjs.
const all = import.meta.glob<ImageMetadata>(
  "/images/**/*.{jpg,jpeg,png,webp,avif,gif,tif,tiff,JPG,JPEG,PNG,WEBP,AVIF,GIF,TIF,TIFF}",
  { eager: true, import: "default" },
);

const byName = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/** images/<folder>/<name>.* (e.g. "artery", "banner"), if it exists. */
export function picture(folder: string, name: string) {
  const prefix = `/images/${folder}/${name}.`;
  const key = Object.keys(all).find((p) => p.startsWith(prefix));
  return key ? all[key] : undefined;
}

/** Every photo directly inside images/<folder>/, in name order. */
export function photosIn(folder: string) {
  const prefix = `/images/${folder}/`;
  return Object.keys(all)
    .filter((p) => p.startsWith(prefix) && !p.slice(prefix.length).includes("/"))
    .sort(byName)
    .map((p) => all[p]);
}

/** Widths to offer the browser, never wider than the picture itself. */
const upTo = (max: number, wanted: number[]) => [...wanted.filter((w) => w < max), max];

/** A responsive WebP: several widths so phones get small files and retina screens get sharp ones. */
export function responsive(src: ImageMetadata, wanted: number[], quality = 82) {
  const max = Math.min(src.width, Math.max(...wanted));
  return getImage({ src, width: max, widths: upTo(max, wanted), format: "webp", quality });
}
