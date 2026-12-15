import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync('dist/index.html', 'utf8');

test('homepage content is visible before hydration', () => {
  // Motion can serialize initial opacity 0 as 0.001 in production.
  for (const [, opacity] of html.matchAll(/<[^>]*\sstyle="[^"]*?\bopacity:\s*([\d.]+)/g)) {
    assert.ok(Number(opacity) > 0.01, `Near-invisible SSR content: opacity ${opacity}`);
  }
});

test('GitHub Pages includes the marker and root-relative island assets', () => {
  assert.ok(existsSync('dist/.nojekyll'));
  const urls = [...html.matchAll(/(?:component|renderer)-url="([^"]+)"/g)];
  assert.ok(urls.length > 0);
  for (const [, url] of urls) {
    assert.match(url, /^\/_astro\//);
    assert.ok(existsSync(`dist${url}`), `Missing island asset: ${url}`);
  }
});
