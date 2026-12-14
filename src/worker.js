import { serveMarkdown } from 'reallysimpledocs/markdown';
import docs from '../.astro/reallysimpledocs/markdown-routes.json';
import site from '../.astro/site-markdown.json';

const routes = { ...docs, ...site };

export default {
  fetch(request, env) {
    return serveMarkdown(request, routes, asset => env.ASSETS.fetch(asset));
  },
};
