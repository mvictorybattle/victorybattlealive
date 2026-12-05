import { defineConfig } from "astro/config";

// On GitHub Pages without a custom domain the site lives at
// https://mvictorybattle.github.io/victorybattlealive/, so pages need that prefix.
// Once victorybattlealive.com points here, set GITHUB_PAGES_BASE to "" in the workflow.
const base = process.env.GITHUB_PAGES_BASE ?? "";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://victorybattlealive.com",
  base: base || "/",
  trailingSlash: "ignore",
});
