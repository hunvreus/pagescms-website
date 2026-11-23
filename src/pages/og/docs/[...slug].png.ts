import type { APIRoute } from 'astro';
import documentation from '../../../generated/documentation.json';
import { renderDocsCard } from '../../../lib/og-image.js';
import { docsTrail } from '../../../lib/docs-trail.js';

export const prerender = true;

// One card per docs page; RSD points each page at it via `site.pageSocialImage`.
export function getStaticPaths() {
  return Object.entries(documentation.pages).map(([slug, page]) => ({ params: { slug }, props: { page: { ...page, trail: docsTrail(slug, page.title) } } }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderDocsCard(props.page), { headers: { 'Content-Type': 'image/png' } });
