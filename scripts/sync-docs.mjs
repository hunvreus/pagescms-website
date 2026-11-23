import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readDocMetadata } from '../src/lib/doc-metadata.js';
import { mergeNavigation, validateNavigation } from './merge-navigation.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
export function readArtifact(directory, { hosted } = {}) {
  const manifest = JSON.parse(readFileSync(join(directory, 'manifest.json'), 'utf8'));
  if (typeof manifest.version !== 'string' || !Array.isArray(manifest.files)) throw new Error('Invalid documentation manifest');
  const files = new Map();
  for (const file of manifest.files) {
    if (!(file.path === 'docs.json' || /^docs\/[A-Za-z0-9_./-]+\.md$/.test(file.path)) || file.path.split('/').includes('..')) throw new Error('Invalid documentation path');
    const text = readFileSync(join(directory, file.path), 'utf8');
    if (createHash('sha256').update(text).digest('hex') !== file.sha256) throw new Error(`Documentation integrity mismatch: ${file.path}`);
    if (files.has(file.path)) throw new Error(`Duplicate documentation path: ${file.path}`);
    if (file.path !== 'docs.json') {
      try {
        const data = readDocMetadata(text);
        if (hosted === true && data.availability !== 'hosted') throw new Error('Hosted pages require availability: hosted');
        if (hosted === false && data.availability !== undefined) throw new Error('Hosted-only pages must belong to the hosted repository');
      } catch (error) { throw new Error(`${file.path}: ${error.message}`, { cause: error }); }
    }
    files.set(file.path, text);
  }
  if (!files.has('docs.json')) throw new Error('Missing documentation navigation');
  const navigation = JSON.parse(files.get('docs.json'));
  files.delete('docs.json');
  validateNavigation(navigation, files);
  return { manifest, files, navigation };
}
function clearMarkdown(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) clearMarkdown(path);
    else if (path.endsWith('.md')) rmSync(path);
  }
}
export function syncDocs() {
  const core = readArtifact(resolve(root, process.env.PAGESCMS_REFERENCE_DIR || '../pagescms/public/reference'), { hosted: false });
  const hosted = readArtifact(resolve(root, process.env.PAGESCMS_HOSTED_REFERENCE_DIR || '../pagescms-hosted/public/reference'), { hosted: true });
  if (hosted.manifest.coreVersion !== core.manifest.version) throw new Error('Core and hosted documentation versions do not match');
  const files = new Map(core.files);
  for (const [path, text] of hosted.files) {
    if (files.has(path)) throw new Error(`Conflicting documentation path: ${path}`);
    files.set(path, text);
  }
  const menu = mergeNavigation(core.navigation.menu, hosted.navigation.menu);
  const prepared = prepareDocs(files, menu, { appUrl: process.env.PUBLIC_APP_URL });
  // Validate everything before touching the generated input tree.
  clearMarkdown(join(root, 'docs'));
  for (const [path, text] of prepared.files) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  writeFileSync(join(root, 'docs/docs.json'), JSON.stringify({ menu: prepared.menu }, null, 2) + '\n');
  mkdirSync(join(root, 'src/generated'), { recursive: true });
  writeFileSync(join(root, 'src/generated/documentation.json'), JSON.stringify({ core: core.manifest.version, hosted: hosted.manifest.version, pages: prepared.pages }, null, 2) + '\n');
}

// Adapt release inputs without changing product-owned Markdown or navigation.
export function prepareDocs(files, menu, { appUrl } = {}) {
  const pages = {};
  const output = new Map();
  for (const [path, source] of files) {
    const metadata = readDocMetadata(source);
    const slug = path.replace(/^docs\//, '').replace(/\.md$/, '');
    const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '').trim();
    // RDS consumes the first h1 as its page title. Always emit exactly one.
    const content = body.replace(/^# [^\n]+(?:\n|$)/, '').trimStart()
      .replace(/\{%\s*lucide\s+[\s\S]*?%\}/g, '')
      .replace(/class="badge-outline"/g, 'class="badge" data-variant="outline"')
      .replaceAll('[app.pagescms.org](https://app.pagescms.org)', `[${appUrl ? new URL(appUrl).host : 'app.pagescms.org'}](${appUrl || 'https://app.pagescms.org'})`)
      .replaceAll('href="https://app.pagescms.org/"', `href="${new URL(appUrl || 'https://app.pagescms.org').href.replaceAll('&', '&amp;')}"`)
      .replaceAll('text-[var(--prism-keyword)]', 'text-primary');
    const description = metadata.description;
    output.set(path, `---\ntitle: ${JSON.stringify(metadata.title)}\ndescription: ${JSON.stringify(description)}\n---\n\n${slug === 'reference' ? '' : `# ${metadata.title}\n\n`}${content}\n`);
    pages[slug] = { title: metadata.title, description, ...(metadata.plan ? { plan: metadata.plan } : {}), ...(metadata.availability ? { availability: metadata.availability } : {}), ...(body.includes('data-search-exclude="availability"') ? { excludeAvailability: true } : {}) };
  }
  const adapt = nodes => nodes.map(node => {
    if (typeof node === 'string') {
      const slug = pages[node] ? node : `${node}/index`;
      if (!pages[slug]) throw new Error(`Missing RDS page: ${node}`);
      return { slug };
    }
    return node.items ? { ...node, items: adapt(node.items) } : structuredClone(node);
  });
  return { files: output, menu: adapt(menu), pages };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) syncDocs();
