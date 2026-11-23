import { fileURLToPath } from 'node:url';
import reallySimpleDocs from 'reallysimpledocs/astro';
import { hugeiconsPlugin } from '../lib/hugeicons.js';

// Keep the RDS runtime intact; supply the Pages CMS availability-aware LLM index
// at route registration time so Astro never sees duplicate endpoint definitions.
export default function pagesCmsDocs(options) {
  const integration = reallySimpleDocs(options);
  const setup = integration.hooks['astro:config:setup'];
  integration.hooks['astro:config:setup'] = context => {
    context.updateConfig({ vite: { plugins: [hugeiconsPlugin()] } });
    return setup({
      ...context,
      injectRoute(route) {
        context.injectRoute(route.pattern === 'llms.txt'
          ? { ...route, entrypoint: fileURLToPath(new URL('../endpoints/llms.txt.ts', import.meta.url)) }
          : route);
      },
    });
  };
  return integration;
}
