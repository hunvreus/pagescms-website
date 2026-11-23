import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { collectMenuSlugs, docUrl } from '../src/lib/menu.js';
import { mergeNavigation } from './merge-navigation.mjs';
import { readArtifact } from './sync-docs.mjs';

const core = readArtifact(process.env.PAGESCMS_REFERENCE_DIR || '../pagescms/public/reference', { hosted: false });
const hosted = readArtifact(process.env.PAGESCMS_HOSTED_REFERENCE_DIR || '../pagescms-hosted/public/reference', { hosted: true });
const docs = new Map([...core.files, ...hosted.files]);
const urls = new Set([...docs.keys()].map(path => docUrl(path.replace(/^docs\//, '').replace(/\.md$/, ''))));
test('all menu entries and internal documentation links resolve', () => {
  const menu = mergeNavigation(core.navigation.menu, hosted.navigation.menu);
  for (const slug of collectMenuSlugs(menu)) assert.ok(urls.has(docUrl(slug)), `Missing menu page: ${slug}`);
  const missing = [];
  for (const [path, source] of docs) {
    // readArtifact validates actual YAML frontmatter and source ownership.
    for (const match of source.matchAll(/(?:\]\(|href=["'])(\/docs\/[^\s"')#]*)/g)) {
      const target = match[1].replace(/\/$/, '') + '/';
      if (!urls.has(target)) missing.push(`${path}: ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});
test('release inputs agree and reject private source material', () => {
  assert.equal(hosted.manifest.coreVersion, core.manifest.version);
  assert.ok(docs.has('docs/guides/auto-configure.md'));
  assert.equal([...docs.keys()].some(path => path.includes('runbooks/')), false);
});
