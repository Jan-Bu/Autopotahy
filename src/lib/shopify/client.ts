// Shopify Storefront API Client using GraphQL Request

import { GraphQLClient } from 'graphql-request';
import { getStorefrontApiUrl, getStorefrontHeaders, isShopifyConfigured } from './config';
import type { ShopifyApiResponse } from '@/types/shopify';

class ShopifyClient {
  private client: GraphQLClient | null = null;

  constructor() {
    if (isShopifyConfigured()) {
      this.client = new GraphQLClient(getStorefrontApiUrl(), {
        headers: getStorefrontHeaders(),
      });
    }
  }

  isConfigured(): boolean {
    return this.client !== null;
  }

  async query<T>(query: string, variables?: any): Promise<ShopifyApiResponse<T>> {
    if (!this.client) {
      throw new Error(
        'Shopify is not configured. Please set VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN in your .env file.'
      );
    }

    try {
      const data = await this.client.request<T>(query, variables);
      return { data };
    } catch (error: any) {
      console.error('Shopify API Error:', error);

      if (error.response?.errors) {
        return {
          errors: error.response.errors,
        };
      }

      throw error;
    }
  }

  async mutate<T>(mutation: string, variables?: any): Promise<ShopifyApiResponse<T>> {
    return this.query<T>(mutation, variables);
  }
}

// Export singleton instance
export const shopifyClient = new ShopifyClient();

// Helper function to extract node data from Shopify edges
export function extractNodes<T>(edges?: Array<{ node: T }> | null): T[] {
  if (!edges) return [];
  return edges.map((edge) => edge.node);
}

// Helper to get first image from product
export function getFirstImage(images?: { edges: Array<{ node: { url: string; altText: string | null } }> }): string {
  if (!images || images.edges.length === 0) {
    return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80';
  }
  return images.edges[0].node.url;
}

// Helper to get all image URLs
export function getAllImages(images?: { edges: Array<{ node: { url: string; altText: string | null } }> }): string[] {
  if (!images || images.edges.length === 0) {
    return ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'];
  }
  return images.edges.map((edge) => edge.node.url);
}

// Helper to get metafield value by key
export function getMetafieldValue(
  metafields?: { edges: Array<{ node: { namespace: string; key: string; value: string } }> },
  namespace: string,
  key: string
): string | null {
  if (!metafields) return null;

  const metafield = metafields.edges.find(
    (edge) => edge.node.namespace === namespace && edge.node.key === key
  );

  return metafield ? metafield.node.value : null;
}

// Helper to parse price from Shopify format
export function parsePrice(amount: string): number {
  return parseFloat(amount);
}

// Helper to format price for display
export function formatPrice(amount: string | number, currencyCode: string = 'CZK'): string {
  const price = typeof amount === 'string' ? parseFloat(amount) : amount;

  return new Intl.NumberFormat('cs-CZ', {
    style: 'currency',
    currency: currencyCode,
  }).format(price);
}
