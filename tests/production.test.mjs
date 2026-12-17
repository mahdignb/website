import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync('dist/index.html', 'utf8');

test('homepage content is visible on first render', () => {
  for (const [, opacity] of html.matchAll(/<[^>]*\sstyle="[^"]*?\bopacity:\s*([\d.]+)/g)) {
    assert.ok(Number(opacity) > 0.01, `Near-invisible SSR content: opacity ${opacity}`);
  }
});

test('GitHub Pages includes the static site marker', () => {
  assert.ok(existsSync('dist/.nojekyll'));
});

test('homepage controls ship inline without hydration or external scripts', () => {
  assert.doesNotMatch(html, /<astro-island|<script[^>]+\bsrc=/);
  assert.match(html, /Simulate Failover/);
  assert.match(html, /Copy email address/);
  const controls = [...html.matchAll(/aria-controls="((?:diagram|route)-[^"]+)"/g)];
  assert.equal(controls.length, 5);
  for (const [, id] of controls) assert.ok(html.includes(`id="${id}"`));
});
