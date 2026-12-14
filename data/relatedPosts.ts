/**
 * "More from the journal" cards under each post, picked by subject (not simply the newest three).
 * The post's own `next` link is left out so it is not shown twice. New post: add a row, and add it to 2-3 others.
 */
export const RELATED_POSTS: Record<string, string[]> = {
  'online-business-tax-pakistan': ['real-profit-per-order-cod', 'accept-online-payments-website-pakistan', 'start-online-clothing-brand-pakistan'],
  'ecommerce-website-cost-pakistan': ['shopify-cost-per-month-pakistan', 'shopify-vs-woocommerce-vs-custom-store-pakistan', 'pk-vs-com-domain-pakistan'],
  'accept-online-payments-website-pakistan': ['cod-order-confirmation-message', 'online-business-tax-pakistan', 'ecommerce-website-cost-pakistan'],
  'cod-order-confirmation-message': ['return-exchange-policy-online-store-pakistan', 'cod-profit-calculator', 'accept-online-payments-website-pakistan'],
  'return-exchange-policy-online-store-pakistan': ['cod-order-confirmation-message', 'real-profit-per-order-cod', 'start-online-clothing-brand-pakistan'],
  'start-online-clothing-brand-pakistan': ['do-i-need-a-website-if-i-sell-on-instagram', 'meta-ads-budget-pakistan', 'ecommerce-website-cost-pakistan'],
  'meta-ads-budget-pakistan': ['meta-pixel-conversions-api-setup', 'real-profit-per-order-cod', 'reduce-cod-returns-pakistan'],
  'cod-profit-calculator': ['real-profit-per-order-cod', 'online-business-tax-pakistan', 'meta-ads-budget-pakistan'],
  'daraz-vs-own-website-pakistan': ['do-i-need-a-website-if-i-sell-on-instagram', 'ecommerce-website-cost-pakistan', 'get-business-on-google-maps-pakistan'],
  'shopify-payments-pakistan': ['accept-online-payments-website-pakistan', 'shopify-vs-woocommerce-vs-custom-store-pakistan', 'move-from-shopify-without-losing-seo'],
  'shopify-cost-per-month-pakistan': ['ecommerce-website-cost-pakistan', 'shopify-payments-pakistan', 'move-from-shopify-without-losing-seo'],
  'real-profit-per-order-cod': ['cod-profit-calculator', 'reduce-cod-returns-pakistan', 'online-business-tax-pakistan'],
  'reduce-cod-returns-pakistan': ['cod-order-confirmation-message', 'return-exchange-policy-online-store-pakistan', 'cod-profit-calculator'],
  'do-i-need-a-website-if-i-sell-on-instagram': ['daraz-vs-own-website-pakistan', 'get-business-on-google-maps-pakistan', 'ecommerce-website-cost-pakistan'],
  'shopify-vs-woocommerce-vs-custom-store-pakistan': ['daraz-vs-own-website-pakistan', 'ecommerce-website-cost-pakistan', 'shopify-payments-pakistan'],
  'move-from-shopify-without-losing-seo': ['shopify-cost-per-month-pakistan', 'shopify-vs-woocommerce-vs-custom-store-pakistan', 'pk-vs-com-domain-pakistan'],
  'meta-pixel-conversions-api-setup': ['meta-ads-budget-pakistan', 'real-profit-per-order-cod', 'cod-profit-calculator'],
  'get-business-on-google-maps-pakistan': ['pk-vs-com-domain-pakistan', 'daraz-vs-own-website-pakistan', 'ecommerce-website-cost-pakistan'],
  'pk-vs-com-domain-pakistan': ['get-business-on-google-maps-pakistan', 'ecommerce-website-cost-pakistan', 'start-online-clothing-brand-pakistan'],
};
