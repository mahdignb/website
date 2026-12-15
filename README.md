# mahdignb.ir

Use Node.js 24 and npm. Run `npm ci` to install dependencies and `npm run dev`
to start Astro. `npm run build` checks types and generates static HTML in `dist/`.
Use `npm run preview` to serve that build locally.

## Editing

- Add Markdown files to `src/content/work/` or `src/content/writing/`. The filename becomes the URL slug.
- Each entry needs `title`, `summary` and `tags` in its frontmatter. Case studies also use numeric `order`.
- The Writing navigation link appears once a post reaches its `published: YYYY-MM-DD` date (UTC). Set `draft: true` to keep a dated post private. Drafts, undated and future posts have no generated URLs. Reading time is calculated from the Markdown body.
- The right-hand hero slot in `src/pages/index.astro` renders `Desk.astro`. Replace `<Desk />` with a sized portrait image inside `.visual` to use a photo instead.
- Update the date in `src/pages/now.astro` when revising the Now page.

Run `node --test tests/writing.test.mjs` to verify the publication rules.
The homepage and work index share the four summaries in `src/components/Projects.astro`.
The architecture strip uses native radio buttons and CSS. The theme and copy
button are the only client-side scripts.

## Deployment

Use this directory as the repository root. In **Settings → Pages**, choose
**GitHub Actions** and set the custom domain to `mahdignb.ir`. Configure the
domain’s DNS for GitHub Pages and enable HTTPS once the certificate is ready.
Push or merge a pull request into `master` to run `.github/workflows/deploy.yml`.
