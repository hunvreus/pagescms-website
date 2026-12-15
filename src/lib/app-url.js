export const appUrl = import.meta.env.PUBLIC_APP_URL || 'https://app.pagescms.org';

export function templateUrl(id) {
  const url = new URL(appUrl);
  url.searchParams.set('template', id);
  return url.href;
}
