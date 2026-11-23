import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { readArtifact } from './sync-docs.mjs';
test('navigation is mandatory and integrity checked like Markdown', () => {
  const directory = mkdtempSync(join(tmpdir(), 'pagescms-docs-'));
  const text = JSON.stringify({ menu: [] });
  const file = { path: 'docs.json', sha256: createHash('sha256').update(text).digest('hex') };
  const manifest = files => writeFileSync(join(directory, 'manifest.json'), JSON.stringify({ version: '3.0.0', files }));
  try {
    manifest([]);
    assert.throws(() => readArtifact(directory), /Missing documentation navigation/);
    writeFileSync(join(directory, 'docs.json'), text);
    manifest([file]);
    assert.deepEqual(readArtifact(directory).navigation, { menu: [] });
    manifest([file, file]);
    assert.throws(() => readArtifact(directory), /Duplicate documentation path/);
    manifest([file]);
    writeFileSync(join(directory, 'docs.json'), '{"menu":["tampered"]}');
    assert.throws(() => readArtifact(directory), /integrity mismatch/);
  } finally { rmSync(directory, { recursive: true, force: true }); }
});

test('sync enforces metadata and source ownership', () => {
  const directory = mkdtempSync(join(tmpdir(), 'pagescms-metadata-'));
  try {
    // A flat docs path is still a curated artifact path; no source tree is read.
    const setPage = fields => {
      const text = `---\ntitle: Example\ndescription: Example\n${fields}\n---\nBody`;
      const nav = '{"menu":[]}';
      writeFileSync(join(directory, 'docs.json'), nav);
      mkdirSync(join(directory, 'docs'), { recursive: true });
      writeFileSync(join(directory, 'docs/example.md'), text);
      writeFileSync(join(directory, 'manifest.json'), JSON.stringify({ version: '3', files: [
        { path: 'docs.json', sha256: createHash('sha256').update(nav).digest('hex') },
        { path: 'docs/example.md', sha256: createHash('sha256').update(text).digest('hex') },
      ] }));
    };
    setPage('');
    assert.throws(() => readArtifact(directory, { hosted: true }), /Hosted pages require/);
    setPage('availability: hosted\nplan: pro');
    assert.doesNotThrow(() => readArtifact(directory, { hosted: true }));
    assert.throws(() => readArtifact(directory, { hosted: false }), /must belong to the hosted/);
    setPage('plan: Pro');
    assert.throws(() => readArtifact(directory), /plan must be pro/);
  } finally { rmSync(directory, { recursive: true, force: true }); }
});
