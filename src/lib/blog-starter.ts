import { readFileSync } from 'node:fs';
import { load } from 'js-yaml';
import demo from '../content/frameworks/astro-demo.json';

export type Blog = 'astro' | 'hugo' | 'jekyll' | 'nextjs' | 'eleventy';

// Only the code examples shown on the landing pages live in this project.
export function starter(id: Blog) {
  const read = (file: string) => readFileSync('src/content/frameworks/examples/' + file, 'utf8');
  const config = read(id + '.yml');
  const example = read(id === 'astro' ? 'astro.content.config.ts.txt' : id + '.md');
  const { content, media } = load(config) as {
    content: { path: string }[];
    media: { input: string; output: string };
  };
  const folder = content[0].path;
  const posts = demo.articles.slice(0, 4).map(({ slug, date, image, title, author }) => {
    const name = (id === 'jekyll' ? date + '-' : '') + slug + '.md';
    return { name, title: title.en, author, image };
  });
  return { config, example, folder, media, posts };
}
