// Shopify Storefront API Configuration

export const shopifyConfig = {
  storeDomain: import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || '',
  storefrontAccessToken: import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN || '',
  apiVersion: import.meta.env.VITE_SHOPIFY_API_VERSION || '2024-01',
  language: import.meta.env.VITE_SHOPIFY_LANGUAGE || 'CS',
  currency: import.meta.env.VITE_SHOPIFY_CURRENCY || 'CZK',
  analyticsEnabled: import.meta.env.VITE_SHOPIFY_ANALYTICS_ENABLED === 'true',
};

export const getStorefrontApiUrl = () => {
  const { storeDomain, apiVersion } = shopifyConfig;
  return `https://${storeDomain}/api/${apiVersion}/graphql.json`;
};

export const getStorefrontHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'X-Shopify-Storefront-Access-Token': shopifyConfig.storefrontAccessToken,
  };
};

// Validation helper
export const validateShopifyConfig = () => {
  const errors: string[] = [];

  if (!shopifyConfig.storeDomain) {
    errors.push('VITE_SHOPIFY_STORE_DOMAIN is not set');
  }

  if (!shopifyConfig.storefrontAccessToken) {
    errors.push('VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN is not set');
  }

  if (!shopifyConfig.storeDomain.includes('.myshopify.com')) {
    errors.push('VITE_SHOPIFY_STORE_DOMAIN must be a valid Shopify domain (e.g., your-store.myshopify.com)');
  }

  if (errors.length > 0) {
    console.error('Shopify configuration errors:', errors);
    return false;
  }

  return true;
};

// Check if Shopify is properly configured
export const isShopifyConfigured = () => {
  return (
    shopifyConfig.storeDomain !== '' &&
    shopifyConfig.storefrontAccessToken !== '' &&
    shopifyConfig.storeDomain !== 'your-store.myshopify.com' &&
    shopifyConfig.storefrontAccessToken !== 'your-storefront-access-token-here'
  );
};
