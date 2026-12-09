import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { chmodSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { list } from 'tar';
import { writeArchive } from './docs-archive.mjs';

test('public archives ignore local metadata and unlisted files', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'docs-archive-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const nav = '{"menu":[]}';
  const path = join(dir, 'docs.json');
  writeFileSync(path, nav);
  const files = [{ path: 'docs.json', sha256: createHash('sha256').update(nav).digest('hex') }];
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ version: '1', files }));
  const sources = { core: dir, hosted: dir };
  const first = join(dir, 'first.tar.gz');
  const second = join(dir, 'second.tar.gz');
  await writeArchive(first, sources);
  chmodSync(path, 0o755);
  utimesSync(path, 1234, 1234);
  writeFileSync(join(dir, 'private.txt'), 'unlisted');
  await writeArchive(second, sources);
  assert.deepEqual(readFileSync(first), readFileSync(second));
  const paths = [];
  await list({ file: second, onReadEntry(entry) {
    paths.push(entry.path);
    assert.equal(entry.mode, 0o644);
    assert.ok(!entry.uid && !entry.gid && !entry.uname && !entry.gname);
  } });
  assert.deepEqual(paths, ['core/docs.json', 'core/manifest.json', 'hosted/docs.json', 'hosted/manifest.json']);
});
