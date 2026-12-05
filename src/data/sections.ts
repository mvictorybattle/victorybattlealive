// Each section's photos come from images/<slug>/ in this repository.
// Add, remove or rename photos there and the gallery updates on the next build.
// Edit a title or blurb here to change what the site shows.

export type Section = { slug: string; title: string; blurb?: string };

export const home: Section[] = [{ slug: "token-of-gratitude", title: "Token of Gratitude" }];

export const now: Section[] = [{ slug: "hideas", title: "Hideas" }];

export const highlights: Section[] = [
  { slug: "artery", title: "Artery" },
  { slug: "field-trip", title: "Field Trip" },
  { slug: "camp-pursuit", title: "Camp Pursuit" },
  { slug: "boobyball", title: "Boobyball" },
  { slug: "dance-on-cancer", title: "Dance on Cancer" },
  { slug: "union-summer", title: "Union Summer" },
  { slug: "soho-house", title: "Soho House" },
  { slug: "live-stream", title: "Live Stream" },
];
