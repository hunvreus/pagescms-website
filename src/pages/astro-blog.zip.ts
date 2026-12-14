import { readFileSync } from 'node:fs';
import { zipSync } from 'fflate';

// Package only the starter sources. Local builds and credentials must never enter the archive.
const paths = [
  ".pages.yml",
  "src/content.config.ts",
  "package.json",
  ".gitignore",
  "README.md",
  "src/pages/index.astro",
  "src/content/blog/swimming-before-sunrise.md",
  "src/content/blog/a-week-by-the-lake.md",
  "src/content/blog/the-studio-rebuild.md",
  "src/content/blog/walks-before-work.md",
  "src/assets/blog/coast.jpg",
  "src/assets/blog/lake.jpg",
  "src/assets/blog/studio.jpg",
  "src/assets/blog/forest.jpg"
];
export function GET() {
  const files = Object.fromEntries(paths.map(path => [
    'astro-blog/' + path, readFileSync('starters/astro-blog/' + path),
  ]));
  return new Response(zipSync(files, { mtime: new Date(2020, 0, 1) }), {
    headers: { 'Content-Type': 'application/zip' },
  });
}
