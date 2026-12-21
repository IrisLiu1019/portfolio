/**
 * Privacy-friendly visitor analytics for the public portfolio.
 *
 * Enable:
 * 1. Create a site at https://dash.cloudflare.com/ -> Web Analytics.
 * 2. Copy the PUBLIC site beacon token from Cloudflare's JS snippet.
 * 3. Paste that token between the quotes below. Never paste an API token.
 * 4. Publish the updated dist/ directory with GitHub Pages.
 *
 * View the private reporting dashboard in your own Cloudflare account.
 * GitHub Pages is static: there is no public /admin endpoint and no visitor
 * database or API secret stored in this repository.
 */
const CLOUDFLARE_SITE_BEACON_TOKEN = '';

export function initAnalytics() {
  const hostname = window.location.hostname;
  const local = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '';
  if (!CLOUDFLARE_SITE_BEACON_TOKEN || local) return;

  // Cloudflare's published beacon is loaded only after a site token is set.
  // All website pages already import site.js, so each page view is counted.
  const beacon = document.createElement('script');
  beacon.defer = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: CLOUDFLARE_SITE_BEACON_TOKEN }));
  document.head.appendChild(beacon);
}
