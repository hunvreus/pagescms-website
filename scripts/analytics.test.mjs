import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { filterEvent, installAnalytics } from '../src/lib/analytics.js';

const host = 'https://eu.i.posthog.com';
const token = 'phc_example';

test('does not load in previews or without a valid project and host', () => {
  for (const [origin, key, url] of [
    ['https://staging.pagescms.org', token, host], ['https://pagescms.org', '', host],
    ['https://pagescms.org', token, 'https://invalid.test'],
  ]) installAnalytics({ location: { origin } }, key, url, () => assert.fail());
});

test('reports categories and the selected period, never arbitrary query or SDK data', async () => {
  const { window } = new JSDOM('<a href="https://app.pagescms.org/?upgrade=month&secret=private">Pro</a>', {
    url: 'https://pagescms.org/fr/pricing/?email=private', referrer: 'https://chatgpt.com/c/private',
  });
  const events = [];
  installAnalytics(window, token, host, async () => ({ default: { init: () => ({
    onSessionId: callback => callback(),
    unregister: key => assert.equal(key, "$client_session_props"),
    capture: (event, details) => events.push([event, details]),
  }) } }));
  window.document.querySelector('a').dispatchEvent(new window.MouseEvent('auxclick', { bubbles: true, button: 1 }));
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(events, [
    ['site_landed', { source: 'chatgpt', page: 'pricing' }],
    ['app_clicked', { page: 'pricing', intent: 'pro', interval: 'month' }],
  ]);
  const cleaned = filterEvent({ event: 'app_clicked', $set_once: { path: 'private' },
    properties: { $current_url: 'private', $set: { email: 'private' }, intent: 'pro' } });
  assert.deepEqual(cleaned.properties, { intent: 'pro' });
  assert.equal(JSON.stringify(cleaned).includes('private'), false);
  assert.equal(filterEvent({ event: '$autocapture' }), null);
});
