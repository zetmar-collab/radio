import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../public/sw.js', import.meta.url), 'utf8');
function worker(caches) {
  const handlers = {};
  runInNewContext(source, {
    URL, Response, caches,
    self: { location: new URL('https://zetmar-collab.github.io/radio/sw.js'), addEventListener: (type, handler) => { handlers[type] = handler; }, skipWaiting() {}, clients: { claim() {} } },
  });
  return handlers;
}
test('offline installation caches only resources in /radio/', async () => {
  let urls;
  const handlers = worker({ open: async () => ({ addAll: async items => { urls = items; } }) });
  let work;
  handlers.install({ waitUntil: promise => { work = promise; } });
  await work;
  assert.ok(urls.length >= 6);
  assert.ok(urls.every(url => url.startsWith('/radio/')));
  assert.ok(urls.includes('/radio/index.html'));
});
test('activation preserves Podwave, other apps and unrelated caches', async () => {
  const removed = [];
  const handlers = worker({ keys: async () => ['podwave-v1', 'na-biezaco-v1', 'fala:/other/:old', 'fala:/radio/:old'], delete: async key => removed.push(key) });
  let work;
  handlers.activate({ waitUntil: promise => { work = promise; } });
  await work;
  assert.deepEqual(removed, ['fala:/radio/:old']);
});
test('requests outside the app scope are not intercepted', () => {
  const handlers = worker({});
  for (const url of ['https://zetmar-collab.github.io/podwave/', 'https://zetmar-collab.github.io/na-biezaco/', 'https://radio.example/stream']) {
    handlers.fetch({ request: { url, method: 'GET' }, respondWith() { assert.fail('Out-of-scope request intercepted'); } });
  }
});
