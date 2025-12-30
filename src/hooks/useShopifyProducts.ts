// React hook for fetching products from Shopify

import { useQuery } from '@tanstack/react-query';
import { shopifyApi } from '@/lib/shopify';
import { isShopifyConfigured } from '@/lib/shopify/config';
import { products as fallbackProducts } from '@/data/products';
import type { Product } from '@/types/shopify';

export function useShopifyProducts() {
  return useQuery({
    queryKey: ['shopify-products'],
    queryFn: async () => {
      // If Shopify is not configured, return fallback static products
      if (!isShopifyConfigured()) {
        console.warn('Shopify is not configured. Using fallback static products.');
        return fallbackProducts;
      }

      const { products: shopifyProducts } = await shopifyApi.getProducts(100);

      // Transform Shopify products to app format
      const transformedProducts = shopifyProducts.map(product =>
        shopifyApi.transformProduct(product)
      );

      return transformedProducts;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
}

export function useShopifyProduct(handle: string) {
  return useQuery({
    queryKey: ['shopify-product', handle],
    queryFn: async () => {
      // If Shopify is not configured, find product in fallback data
      if (!isShopifyConfigured()) {
        console.warn('Shopify is not configured. Using fallback static product.');
        return fallbackProducts.find(p => p.id === handle) || null;
      }

      const shopifyProduct = await shopifyApi.getProductByHandle(handle);

      if (!shopifyProduct) return null;

      return shopifyApi.transformProduct(shopifyProduct);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!handle,
  });
}

export function useShopifyCollection(collectionHandle: string) {
  return useQuery({
    queryKey: ['shopify-collection', collectionHandle],
    queryFn: async () => {
      if (!isShopifyConfigured()) {
        console.warn('Shopify is not configured. Filtering static products by category.');

        // Map collection handles to categories
        const categoryMap: { [key: string]: string } = {
          'floor-mats': 'floorMats',
          'upholstery': 'upholstery',
        };

        const category = categoryMap[collectionHandle];
        if (!category) return { collection: null, products: fallbackProducts };

        const filteredProducts = fallbackProducts.filter(p => p.category === category);
        return {
          collection: {
            title: collectionHandle,
            handle: collectionHandle
          },
          products: filteredProducts
        };
      }

      const { collection, products: shopifyProducts } = await shopifyApi.getProductsByCollection(collectionHandle);

      const transformedProducts = shopifyProducts.map(product =>
        shopifyApi.transformProduct(product)
      );

      return { collection, products: transformedProducts };
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!collectionHandle,
  });
}

export function useSearchProducts(searchQuery: string) {
  return useQuery({
    queryKey: ['shopify-search', searchQuery],
    queryFn: async () => {
      if (!isShopifyConfigured()) {
        console.warn('Shopify is not configured. Searching in static products.');

        const query = searchQuery.toLowerCase();
        const filtered = fallbackProducts.filter(p =>
          p.name.en.toLowerCase().includes(query) ||
          p.name.cz.toLowerCase().includes(query) ||
          p.description.en.toLowerCase().includes(query) ||
          p.description.cz.toLowerCase().includes(query)
        );

        return filtered;
      }

      const shopifyProducts = await shopifyApi.searchProducts(searchQuery);

      return shopifyProducts.map(product => shopifyApi.transformProduct(product));
    },
    staleTime: 1 * 60 * 1000, // 1 minute
    enabled: !!searchQuery && searchQuery.length > 2,
  });
}
