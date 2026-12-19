import { appUrl } from '../lib/app-url.js';
import { installAppReferral } from '../lib/app-referral.js';

installAppReferral(window, appUrl);

if (import.meta.env.PROD && import.meta.env.PUBLIC_POSTHOG_TOKEN) {
  import('../lib/analytics.js').then(({ installAnalytics }) => {
    installAnalytics(window, import.meta.env.PUBLIC_POSTHOG_TOKEN, import.meta.env.PUBLIC_POSTHOG_HOST);
  }).catch(() => {});
}
