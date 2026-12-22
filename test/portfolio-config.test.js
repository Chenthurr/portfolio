import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('package exposes the expected Vite build and test scripts', async () => {
  const pkg = JSON.parse(await read('../package.json'));
  assert.equal(pkg.scripts.build, 'vite build');
  assert.equal(pkg.scripts.test, 'node --test');
});

test('HTML entry point contains the React mount and Vite entry module', async () => {
  const html = await read('../index.html');
  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /src="\/src\/main\.jsx"/);
  assert.match(html, /<meta name="viewport"/);
});

test('Netlify preserves client-side routes with an SPA fallback', async () => {
  const config = await read('../netlify.toml');
  assert.match(config, /command\s*=\s*"npm run build"/);
  assert.match(config, /publish\s*=\s*"dist"/);
  assert.match(config, /from\s*=\s*"\/\*"/);
  assert.match(config, /to\s*=\s*"\/index\.html"/);
  assert.match(config, /status\s*=\s*200/);
});
