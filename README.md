# Victory Battle Alive

The Victory Battle Alive website: Home, Now and Highlights pages, each with photo galleries.

## Photos

Each section shows `images/<section>/banner.webp` as its hero banner, `logo.webp` (if there) on the right of it, and one gallery per subfolder. Which original files go where is listed at the top of `scripts/prepare-images.mjs`. To update them from the originals:

```bash
node scripts/prepare-images.mjs "<the Images folder>"
```

That makes web-ready copies (turned upright, at most 2400px, WebP). The build then makes the small gallery sizes. Section titles live in `src/data/sections.ts`.

## Working on the site

```bash
npm install
npm run dev
```

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`) at https://victorybattlealive.com. The domain's DNS is at Hover: four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME for `www` to `mvictorybattle.github.io`. Leave the MX records alone; they carry the domain's email.
