import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('production leaves the domain in Cloudflare and keeps workers.dev enabled', () => {
  const file = new URL('../wrangler.production.jsonc', import.meta.url);
  const config = JSON.parse(readFileSync(file, 'utf8'));
  assert.equal(config.workers_dev, true);
  assert.equal('route' in config, false);
  assert.equal('routes' in config, false);
});
