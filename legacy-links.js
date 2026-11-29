// Older Paysum links used /#<article> instead of a dedicated URL.
const legacyHelpSlugs = new Set(
  'accept-terms account-exists add-product announcement-bar api-bad-request api-build-failed api-invalid-key api-key api-permission api-rate-limit bad-code balance-short balance-sign-in buyer-missing-order change-look coupon coupon-expired coupon-free-shipping coupon-invalid create-store crypto-coins crypto-wallet-missing custom-domain custom-provider-url discord-add-bot discord-grant-failed discord-guild-access discord-required discord-roles discord-roles-fetch discord-webhook-url domain-ddos domain-invalid domain-premium domain-propagating domain-taken domain-txt elements-hosted elements-trace fraud-hold gift-card-invalid gift-card-short import invalid-email keyauth-missing manual-payments method-unavailable no-keys no-methods no-shipping-country order-not-completed owner-only-credentials password-rules provider-could-not-create refund sale-alerts sell-file sell-on-website session-expired shipping-address square-location status-page store-not-found stripe-key-format stripe-rejected supplier-out suspended team too-many-attempts too-many-requests turn-on-payments usd-only webhook-secret webhook-signature withdraw wrong-password'.split(' '),
)

if (location.pathname === '/' || /^\/help\/?$/.test(location.pathname)) {
  const slug = location.hash.slice(1)
  if (legacyHelpSlugs.has(slug)) location.replace('/help/' + slug + location.search)
}
