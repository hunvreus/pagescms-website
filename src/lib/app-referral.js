import { siteRoute } from './site-locales.js';

const key = 'pagescms:chatgpt';
const lifetime = 30 * 60 * 1000;
const groups = new Map([['/', 'home'], ['/pricing/', 'pricing'], ['/agencies/', 'agencies'], ['/astro-cms/', 'astro']]);
const allowed = new Set([...groups.values(), 'docs', 'other']);

export function landingPage(pathname) {
  const { base } = siteRoute(pathname);
  return base.startsWith('/docs/') ? 'docs' : groups.get(base) ?? 'other';
}

function referral(view) {
  const url = new URL(view.location.href);
  const referrer = view.document.referrer;
  const previous = URL.canParse(referrer) ? new URL(referrer) : null;
  const source = url.searchParams.get('utm_source');
  const now = Date.now();
  let hint;
  if (source === 'chatgpt.com' || (source === null && ['chatgpt.com', 'chat.openai.com'].includes(previous?.hostname))) {
    const landing = landingPage(url.pathname);
    hint = { landing, expires: now + lifetime };
  }
  try {
    if (hint) view.sessionStorage.setItem(key, JSON.stringify(hint));
    else if (source === null && previous?.origin === url.origin) {
      const saved = JSON.parse(view.sessionStorage.getItem(key) ?? 'null');
      if (allowed.has(saved?.landing) && Number.isFinite(saved.expires) && saved.expires > now && saved.expires <= now + lifetime) return saved;
    }
    if (!hint) view.sessionStorage.removeItem(key);
  } catch {
    // With storage disabled, the landing page can still pass the hint directly.
  }
  return hint;
}

export function installAppReferral(view, appUrl) {
  const hint = referral(view);
  if (!hint) return;
  const app = new URL(appUrl);
  // Delegate so links added by docs navigation and billing period changes work too.
  function follow(event) {
    if (event.defaultPrevented || Date.now() >= hint.expires) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== app.origin || link.pathname !== '/' || link.hasAttribute('download')) return;
    const destination = new URL(link.href);
    if (destination.searchParams.has('utm_source')) return;
    const original = link.getAttribute('href');
    destination.searchParams.set('utm_source', 'chatgpt.com');
    destination.searchParams.set('utm_content', hint.landing);
    link.href = destination.href;
    // Leave copied links and browser history snapshots clean.
    view.setTimeout(() => {
      if (link.href === destination.href) link.setAttribute('href', original);
    }, 0);
  }
  view.document.addEventListener('click', follow);
  view.document.addEventListener('auxclick', follow);
}
