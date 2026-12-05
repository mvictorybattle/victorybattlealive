# Victory Battle Alive

The Victory Battle Alive website: Home, Now and Highlights pages, each with photo galleries.

## Photos

Each gallery shows the photos in `images/<section>/`. To update them from the original folders:

```bash
node scripts/prepare-images.mjs "<folder with one subfolder per section>"
```

That makes web-ready copies (turned upright, at most 2400px, WebP). The build then makes the small gallery sizes. Section titles live in `src/data/sections.ts`.

## Working on the site

```bash
npm install
npm run dev
```

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). It is served at https://mvictorybattle.github.io/victorybattlealive/ until victorybattlealive.com points here; then set `GITHUB_PAGES_BASE` to `""` and `SITE_URL` to `https://victorybattlealive.com` in the workflow.
