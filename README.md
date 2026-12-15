# mahdignb.ir

Use Node.js 24 and npm. Run `npm ci` to install dependencies and `npm run dev`
to start Astro. `npm run build` checks types and generates static HTML in `dist/`.
Use `npm run preview` to serve that build locally.

## Editing

- Add Markdown files to `src/content/work/` or `src/content/writing/`. The filename becomes the URL slug.
- Each entry needs `title`, `summary` and `tags` in its frontmatter. Case studies also use numeric `order`.
- The Writing navigation link appears once a post reaches its `published: YYYY-MM-DD` date (UTC). Set `draft: true` to keep a dated post private. Drafts, undated and future posts have no generated URLs. Reading time is calculated from the Markdown body.
- In `src/pages/index.astro`, replace `<Desk slot="visual" />` with a sized portrait using the same slot to use a photo.
- Edit the current interests in `src/data/exploring.ts`.

Run `node --test tests/writing.test.mjs` to verify the publication rules.
The homepage diagrams link to `/systems/`, `/experience/` and `/about/`.
Published posts also appear in `/rss.xml`.
React islands in `src/components/motion/` hydrate on idle or visibility and
load Motion features asynchronously. Subpages use static Astro content with a shared clipboard island.

## Deployment

Use this directory as the repository root. In **Settings → Pages**, choose
**GitHub Actions** and set the custom domain to `mahdignb.ir`. Configure the
domain’s DNS for GitHub Pages and enable HTTPS once the certificate is ready.
Push or merge a pull request into `master` to run `.github/workflows/deploy.yml`.
