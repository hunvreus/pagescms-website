import { readFileSync } from 'node:fs';
import { readDocMetadata } from '../../lib/doc-metadata.js';
export function GET() {
  const source = readFileSync(new URL('../../../docs/reference.md', import.meta.url), 'utf8');
  return new Response(`# ${readDocMetadata(source).title}\n\n${source.replace(/^---\n[\s\S]*?\n---\n/, '').trim()}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
