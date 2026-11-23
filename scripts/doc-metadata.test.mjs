import assert from 'node:assert/strict';
import test from 'node:test';
import { readDocMetadata, docAvailabilityNote } from '../src/lib/doc-metadata.js';
const page = fields => `---\ntitle: Example\ndescription: Example page\n${fields}\n---\nBody`;
test('validates metadata as YAML, within frontmatter only', () => {
  const data = readDocMetadata(page('availability: hosted\nplan: "pro" # Paid'));
  assert.equal(data.plan, 'pro');
  assert.equal(docAvailabilityNote(data), 'Only available with a Pro subscription on hosted Pages CMS.');
  assert.equal(docAvailabilityNote(readDocMetadata(page('availability: hosted'))), 'Only available on hosted Pages CMS.');
  assert.equal(docAvailabilityNote(readDocMetadata(page(''))), '');
  assert.throws(() => readDocMetadata(page('plan: Pro')), /plan must be/);
  assert.throws(() => readDocMetadata(page('availability: hostd')), /availability must be/);
  assert.throws(() => readDocMetadata('---\nplan: pro\n---\n```yaml\ntitle: Wrong\ndescription: Wrong\n```'), /Missing documentation title/);
});
