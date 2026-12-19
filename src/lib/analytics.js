import { landingPage } from './app-referral.js';

const sources = new Map([
  ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'], ['chatgpt', 'chatgpt'],
  ['claude.ai', 'claude'], ['perplexity.ai', 'perplexity'], ['gemini.google.com', 'gemini'],
  ['github.com', 'github'], ['github', 'github'], ['google.com', 'google'], ['google', 'google'],
  ['bing.com', 'bing'], ['x.com', 'x'], ['t.co', 'x'], ['reddit.com', 'reddit'],
  ['newsletter', 'newsletter'],
]);

function acquisition(view) {
  const source = new URL(view.location.href).searchParams.get('utm_source');
  const ref = view.document.referrer;
  const previous = URL.canParse(ref) ? new URL(ref) : null;
  if (!source && previous?.origin === view.location.origin) return;
  const name = source || previous?.hostname;
  return name ? sources.get(name.toLowerCase().replace(/^www\./, '')) ?? 'other' : 'direct';
}

const allowed = new Set([
  'token', 'distinct_id', '$device_id', '$user_id', '$session_id', '$window_id',
  '$is_identified', '$process_person_profile', '$lib', '$lib_version',
  'source', 'page', 'interval', 'intent',
]);

export function filterEvent({ event, uuid, timestamp, properties }) {
  if (event !== 'site_landed' && event !== 'app_clicked') return null;
  return {
    event, uuid, timestamp,
    properties: Object.fromEntries(Object.entries(properties).filter(([key]) => allowed.has(key))),
  };
}

export function installAnalytics(view, token, host, load = () => import('posthog-js/dist/module.slim')) {
  if (view.location.origin !== 'https://pagescms.org' || !/^phc_[a-zA-Z0-9_-]+$/.test(token) ||
      !['https://us.i.posthog.com', 'https://eu.i.posthog.com'].includes(host)) return;
  const sdk = load().then(({ default: posthog }) => posthog.init(token, {
    api_host: host,
    defaults: '2026-08-30',
    cross_subdomain_cookie: true,
    persistence: 'localStorage+cookie',
    person_profiles: 'identified_only',
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    save_campaign_params: false,
    save_referrer: false,
    before_send: filterEvent,
  })).then(client => {
    // The SDK otherwise persists the raw entry URL even with referrer capture off.
    client.onSessionId(() => client.unregister('$client_session_props'));
    return client;
  }).catch(() => null);
  const source = acquisition(view);
  const page = landingPage(view.location.pathname);
  if (source) void sdk.then(client => client?.capture('site_landed', { source, page })).catch(() => {});

  function follow(event) {
    if (event.defaultPrevented || event.button > 1) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== 'https://app.pagescms.org' || link.hasAttribute('download')) return;
    const interval = new URL(link.href).searchParams.get('upgrade');
    const choice = ['month', 'year'].includes(interval) ? { intent: 'pro', interval } : { intent: 'app' };
    const page = landingPage(view.location.pathname);
    void sdk.then(client => client?.capture('app_clicked', { page, ...choice },
      { transport: 'sendBeacon', send_instantly: true })).catch(() => {});
  }
  view.document.addEventListener('click', follow);
  view.document.addEventListener('auxclick', follow);
}
