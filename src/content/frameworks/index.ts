import astro from './astro';
import hugo from './hugo';
import jekyll from './jekyll';
import nextjs from './nextjs';
import eleventy from './eleventy';
import type { Framework } from '../../components/FrameworkPage.astro';
import type { Blog } from '../../lib/blog-starter';

export const frameworks = { astro, hugo, jekyll, nextjs, eleventy } satisfies Record<Blog, Framework>;
