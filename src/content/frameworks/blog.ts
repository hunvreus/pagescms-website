import type { Framework } from '../../components/FrameworkPage.astro';
import { starter, type Blog } from '../../lib/blog-starter';
import demo from './astro-demo.json';

interface BlogPage extends Omit<Framework, 'slug' | 'demo' | 'files'> {
  fileHeading: string;
  fileText: string;
}

export function blogPage(id: Exclude<Blog, 'astro'>, page: BlogPage): Framework {
  const { name, fileHeading, fileText, ...copy } = page;
  const { folder, media, posts } = starter(id);
  const repo = `${id}-blog`;
  return {
    ...copy,
    name,
    slug: `${id}-cms`,
    demo: {
      ...demo, name: `${name} blog`, repo: `acme/${repo}`,
      labels: { en: {
        ...demo.labels.en, articles: 'Posts',
        accessibleLabel: `Pages CMS demo showing a writer editing and saving a post description in the ${name} blog.`,
      } },
    },
    files: {
      heading: fileHeading, text: fileText, repo, collection: 'Posts',
      tree: [
        { name: folder, depth: 0, folder: true },
        ...posts.map(post => ({ name: post.name, depth: 1, highlight: true })),
        { name: media.input, depth: 0, folder: true },
        { name: '.pages.yml', depth: 0 },
      ],
      entries: posts,
    },
  };
}
