import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createManifest } from '../scripts/pwa-manifest.js';

const template = JSON.parse(await readFile(new URL('../public/manifest.webmanifest', import.meta.url), 'utf8'));
test('radio has a unique app identity rather than the shared GitHub Pages origin', () => {
  const manifest = createManifest(template, '/radio/');
  const manifestUrl = new URL('https://zetmar-collab.github.io/radio/manifest.webmanifest');
  const startUrl = new URL(manifest.start_url, manifestUrl);
  const appId = new URL(manifest.id, startUrl.origin);
  assert.equal(appId.href, 'https://zetmar-collab.github.io/radio/');
  assert.notEqual(appId.href, new URL('./', startUrl.origin).href);
  assert.equal(new URL(manifest.scope, manifestUrl).href, startUrl.href);
  assert.equal(template.id, '/radio/');
});
test('manifest paths follow the configured deployment directory', () => {
  for (const base of ['/', '/radio/', '/different-app/']) {
    const manifest = createManifest(template, base);
    assert.equal(manifest.id, base);
    assert.equal(manifest.start_url, base);
    assert.equal(manifest.scope, base);
  }
  assert.throws(() => createManifest(template, 'radio'));
});
