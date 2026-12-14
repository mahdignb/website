# mahdignb.ir

Use Node.js 24 and npm. Run `npm ci` to install dependencies and `npm run dev`
to start Astro. `npm run build` checks types and generates static HTML in `dist/`.
Use `npm run preview` to serve that build locally.

## Editing

- Add Markdown files to `src/content/work/` or `src/content/writing/`. The filename becomes the URL slug.
- Each entry needs `title`, `summary` and `tags` in its frontmatter. Case studies also use numeric `order`.
- Writing without a `published` date appears publicly as a planned outline. Add `published: YYYY-MM-DD` when publishing. Reading time is calculated from the Markdown body.
- Update the date in `src/pages/now.astro` when revising the Now page.

## Deployment

Use this directory as the repository root. In **Settings → Pages**, choose
**GitHub Actions** and set the custom domain to `mahdignb.ir`. Configure the
domain’s DNS for GitHub Pages and enable HTTPS once the certificate is ready.
Push to `main` to run `.github/workflows/deploy.yml`.
