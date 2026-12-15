# mahdignb.ir

Use Node.js 24 and npm. Run `npm ci` to install dependencies and `npm run dev`
to start Astro. `npm run build` checks types and generates static HTML in `dist/`.
Use `npm run preview` to serve that build locally.

## Editing

- Add Markdown files to `src/content/work/` or `src/content/writing/`. The filename becomes the URL slug.
- Each entry needs `title`, `summary` and `tags` in its frontmatter. Case studies also use numeric `order`.
- Writing stays hidden until the first build on or after its `published: YYYY-MM-DD` date (UTC). Draft URLs show an unlisted placeholder. The interactive performance lab is always public. Reading time is calculated from the Markdown body.
- Update the date in `src/pages/now.astro` when revising the Now page.

## Simulations

Run `node --test tests/*.test.mjs` to check the queue, throughput and failover models.
The simulations run locally in the browser. The values in `src/lib/simulation.ts`
are illustrative. Keep the assumptions and no-script examples in
`src/components/lab/` in sync when changing the models.

The Transmitter Console on the home and work pages uses a simulated 13-second
incident. Edit the timing and latency curve in `src/lib/transmitter.ts`.
The recovered state doubles as the static view for reduced motion and disabled
JavaScript.

The homepage comparison uses the reported customer response times. Its
slow-motion view stretches the first 25 milliseconds to 2.5 seconds.
The diagram leaves the duration of the asynchronous insert unspecified.

## Deployment

Use this directory as the repository root. In **Settings → Pages**, choose
**GitHub Actions** and set the custom domain to `mahdignb.ir`. Configure the
domain’s DNS for GitHub Pages and enable HTTPS once the certificate is ready.
Push or merge a pull request into `master` to run `.github/workflows/deploy.yml`.
