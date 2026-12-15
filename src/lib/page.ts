// Bundled Astro scripts run once, but ClientRouter swaps the page DOM on each visit.
export function onPageLoad(setup: (signal: AbortSignal) => void) {
  let page: AbortController | undefined;
  document.addEventListener('astro:page-load', () => {
    page?.abort();
    page = new AbortController();
    document.addEventListener('astro:before-swap', () => page?.abort(), { once: true });
    setup(page.signal);
  });
}
