import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareDocs } from './sync-docs.mjs';
const page = (extra = '') => `---\ntitle: Example\ndescription: Description\n${extra}\n---\n\n## Details\n\nBody`;
test('RDS input resolves directory indexes and keeps availability in metadata, outside the Markdown', () => {
  const files = new Map([['docs/configuration/index.md', page()], ['docs/paid.md', page('availability: hosted\nplan: pro')], ['docs/hosted.md', page('availability: hosted')]]);
  const original = structuredClone(files);
  const result = prepareDocs(files, [{ type: 'group', id: 'docs', items: ['configuration', { type: 'submenu', id: 'more', items: ['paid', 'hosted'] }] }]);
  assert.deepEqual(result.menu[0].items[0], { slug: 'configuration/index' });
  assert.deepEqual(result.menu[0].items[1].items, [{ slug: 'paid' }, { slug: 'hosted' }]);
  const free = result.files.get('docs/hosted.md');
  const paid = result.files.get('docs/paid.md');
  assert.doesNotMatch(free, /Availability|hosted Pages CMS/);
  assert.doesNotMatch(paid, /Availability|Pro subscription/);
  assert.equal(result.pages.hosted.availability, 'hosted');
  assert.equal(result.pages.paid.plan, 'pro');
  assert.deepEqual(files, original);
});
test('keeps one page title and preserves the actual body', () => {
  const source = page().replace('## Details', '# Existing title\n\n## Details');
  const result = prepareDocs(new Map([['docs/index.md', source]]), []);
  const text = result.files.get('docs/index.md');
  assert.equal((text.match(/^# /gm) || []).length, 1);
  assert.match(text, /## Details\n\nBody/);
});

test('removes Eleventy decoration and converts contextual links to Basecoat 1 markup', () => {
  const source = page() + '\n<a class="badge-outline" href="/docs/">Docs {% lucide "arrow-right" %}</a>';
  const result = prepareDocs(new Map([['docs/index.md', source]]), []);
  assert.doesNotMatch(result.files.get('docs/index.md'), /{%|badge-outline/);
  assert.match(result.files.get('docs/index.md'), /class="badge" data-variant="outline"/);
});

test('keeps descriptions in metadata without injecting them into article bodies', () => {
  for (const metadata of ['', 'availability: hosted', 'availability: hosted\nplan: pro']) {
    const result = prepareDocs(new Map([['docs/example.md', page(metadata)]]), []);
    const text = result.files.get('docs/example.md');
    assert.match(text, /description: "Description"/);
    const body = text.replace(/^---\n[\s\S]*?\n---\n/, '');
    assert.doesNotMatch(body, /Description/);
    assert.match(body, /## Details\n\nBody/);
    assert.equal(result.pages.example.description, 'Description');
  }
});
