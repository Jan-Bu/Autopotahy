// Shopify API service layer - High-level API functions

import { shopifyClient, extractNodes, getMetafieldValue, parsePrice, getFirstImage, getAllImages } from './client';
import {
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_PRODUCT_BY_ID_QUERY,
  GET_PRODUCTS_BY_COLLECTION_QUERY,
  CREATE_CART_MUTATION,
  ADD_TO_CART_MUTATION,
  UPDATE_CART_LINE_MUTATION,
  REMOVE_FROM_CART_MUTATION,
  GET_CART_QUERY,
  GET_COLLECTIONS_QUERY,
  SEARCH_PRODUCTS_QUERY,
} from './queries';
import type {
  ShopifyProduct,
  ShopifyCart,
  ShopifyCollection,
  Product,
} from '@/types/shopify';

// Product API
export const shopifyApi = {
  // Get all products
  async getProducts(first: number = 50, after?: string) {
    const response = await shopifyClient.query<{
      products: {
        edges: Array<{ node: ShopifyProduct; cursor: string }>;
        pageInfo: { hasNextPage: boolean };
      };
    }>(GET_PRODUCTS_QUERY, { first, after });

    if (response.errors) {
      console.error('Error fetching products:', response.errors);
      return { products: [], hasNextPage: false };
    }

    const products = extractNodes(response.data?.products.edges);
    const hasNextPage = response.data?.products.pageInfo.hasNextPage || false;

    return { products, hasNextPage };
  },

  // Get products by collection handle
  async getProductsByCollection(handle: string, first: number = 50) {
    const response = await shopifyClient.query<{
      collection: ShopifyCollection;
    }>(GET_PRODUCTS_BY_COLLECTION_QUERY, { handle, first });

    if (response.errors) {
      console.error('Error fetching collection products:', response.errors);
      return { collection: null, products: [] };
    }

    const collection = response.data?.collection;
    const products = extractNodes(collection?.products.edges);

    return { collection, products };
  },

  // Get single product by handle
  async getProductByHandle(handle: string) {
    const response = await shopifyClient.query<{
      product: ShopifyProduct;
    }>(GET_PRODUCT_BY_HANDLE_QUERY, { handle });

    if (response.errors) {
      console.error('Error fetching product:', response.errors);
      return null;
    }

    return response.data?.product || null;
  },

  // Get single product by ID
  async getProductById(id: string) {
    const response = await shopifyClient.query<{
      product: ShopifyProduct;
    }>(GET_PRODUCT_BY_ID_QUERY, { id });

    if (response.errors) {
      console.error('Error fetching product:', response.errors);
      return null;
    }

    return response.data?.product || null;
  },

  // Search products
  async searchProducts(query: string, first: number = 20) {
    const response = await shopifyClient.query<{
      search: {
        edges: Array<{ node: ShopifyProduct }>;
      };
    }>(SEARCH_PRODUCTS_QUERY, { query, first });

    if (response.errors) {
      console.error('Error searching products:', response.errors);
      return [];
    }

    return extractNodes(response.data?.search.edges);
  },

  // Get collections
  async getCollections(first: number = 10) {
    const response = await shopifyClient.query<{
      collections: {
        edges: Array<{ node: ShopifyCollection }>;
      };
    }>(GET_COLLECTIONS_QUERY, { first });

    if (response.errors) {
      console.error('Error fetching collections:', response.errors);
      return [];
    }

    return extractNodes(response.data?.collections.edges);
  },

  // Transform Shopify product to app Product format
  transformProduct(shopifyProduct: ShopifyProduct, language: string = 'cz'): Product {
    const metafields = shopifyProduct.metafields;

    // Get translations from metafields or fallback to title/description
    const titleCz = getMetafieldValue(metafields, 'translations', 'title_cz') || shopifyProduct.title;
    const titleUa = getMetafieldValue(metafields, 'translations', 'title_ua') || shopifyProduct.title;
    const titleRu = getMetafieldValue(metafields, 'translations', 'title_ru') || shopifyProduct.title;

    const descCz = getMetafieldValue(metafields, 'translations', 'description_cz') || shopifyProduct.description;
    const descUa = getMetafieldValue(metafields, 'translations', 'description_ua') || shopifyProduct.description;
    const descRu = getMetafieldValue(metafields, 'translations', 'description_ru') || shopifyProduct.description;

    // Get custom metafields
    const categoryFromMeta = getMetafieldValue(metafields, 'custom', 'category');
    const inferCategory = () => {
      const haystack = [
        shopifyProduct.productType,
        ...(shopifyProduct.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      const isUpholstery =
        haystack.includes('upholstery') ||
        haystack.includes('caloun') ||
        haystack.includes('čaloun') ||
        haystack.includes('interior') ||
        haystack.includes('alcantara') ||
        haystack.includes('antara') ||
        haystack.includes('leather') ||
        haystack.includes('kůže') ||
        haystack.includes('kuze');

      const isFloorMats =
        haystack.includes('floor') ||
        haystack.includes('mat') ||
        haystack.includes('mats') ||
        haystack.includes('koberec') ||
        haystack.includes('koberce') ||
        haystack.includes('eva');

      if (isUpholstery && !isFloorMats) return 'upholstery';
      if (isFloorMats && !isUpholstery) return 'floorMats';
      return 'floorMats';
    };

    const category = categoryFromMeta || inferCategory();
    const material = getMetafieldValue(metafields, 'custom', 'material') || 'EVA';
    const colorsJson = getMetafieldValue(metafields, 'custom', 'colors');
    const compatibilityJson = getMetafieldValue(metafields, 'custom', 'compatibility');
    const isNew = getMetafieldValue(metafields, 'custom', 'is_new') === 'true';

    const colors = colorsJson ? JSON.parse(colorsJson) : [];
    const compatibility = compatibilityJson ? JSON.parse(compatibilityJson) : ['Všechna vozidla'];

    const minPrice = parsePrice(shopifyProduct.priceRange.minVariantPrice.amount);
    const priceOnRequest = minPrice === 0;

    return {
      id: shopifyProduct.handle,
      handle: shopifyProduct.handle,
      shopifyId: shopifyProduct.id,
      category: category as 'floorMats' | 'upholstery',
      name: {
        en: shopifyProduct.title,
        cz: titleCz,
        ua: titleUa,
        ru: titleRu,
      },
      description: {
        en: shopifyProduct.description,
        cz: descCz,
        ua: descUa,
        ru: descRu,
      },
      price: priceOnRequest ? undefined : minPrice,
      priceOnRequest,
      currencyCode: shopifyProduct.priceRange.minVariantPrice.currencyCode,
      image: getFirstImage(shopifyProduct.images),
      images: getAllImages(shopifyProduct.images),
      colors,
      material,
      compatibility,
      inStock: shopifyProduct.availableForSale,
      isNew,
      variants: extractNodes(shopifyProduct.variants.edges),
    };
  },
};

// Cart API
export const cartApi = {
  // Create new cart
  async createCart(lines: Array<{ merchandiseId: string; quantity: number }> = []) {
    const response = await shopifyClient.mutate<{
      cartCreate: {
        cart: ShopifyCart;
        userErrors: Array<{ field: string[]; message: string }>;
      };
    }>(CREATE_CART_MUTATION, {
      input: {
        lines,
      },
    });

    if (response.errors || response.data?.cartCreate.userErrors.length) {
      console.error('Error creating cart:', response.errors || response.data?.cartCreate.userErrors);
      return null;
    }

    return response.data?.cartCreate.cart || null;
  },

  // Add items to cart
  async addToCart(cartId: string, lines: Array<{ merchandiseId: string; quantity: number }>) {
    const response = await shopifyClient.mutate<{
      cartLinesAdd: {
        cart: ShopifyCart;
        userErrors: Array<{ field: string[]; message: string }>;
      };
    }>(ADD_TO_CART_MUTATION, { cartId, lines });

    if (response.errors || response.data?.cartLinesAdd.userErrors.length) {
      console.error('Error adding to cart:', response.errors || response.data?.cartLinesAdd.userErrors);
      return null;
    }

    return response.data?.cartLinesAdd.cart || null;
  },

  // Update cart line quantity
  async updateCartLine(cartId: string, lineId: string, quantity: number) {
    const response = await shopifyClient.mutate<{
      cartLinesUpdate: {
        cart: ShopifyCart;
        userErrors: Array<{ field: string[]; message: string }>;
      };
    }>(UPDATE_CART_LINE_MUTATION, {
      cartId,
      lines: [{ id: lineId, quantity }],
    });

    if (response.errors || response.data?.cartLinesUpdate.userErrors.length) {
      console.error('Error updating cart:', response.errors || response.data?.cartLinesUpdate.userErrors);
      return null;
    }

    return response.data?.cartLinesUpdate.cart || null;
  },

  // Remove items from cart
  async removeFromCart(cartId: string, lineIds: string[]) {
    const response = await shopifyClient.mutate<{
      cartLinesRemove: {
        cart: ShopifyCart;
        userErrors: Array<{ field: string[]; message: string }>;
      };
    }>(REMOVE_FROM_CART_MUTATION, { cartId, lineIds });

    if (response.errors || response.data?.cartLinesRemove.userErrors.length) {
      console.error('Error removing from cart:', response.errors || response.data?.cartLinesRemove.userErrors);
      return null;
    }

    return response.data?.cartLinesRemove.cart || null;
  },

  // Get cart by ID
  async getCart(cartId: string) {
    const response = await shopifyClient.query<{
      cart: ShopifyCart;
    }>(GET_CART_QUERY, { id: cartId });

    if (response.errors) {
      console.error('Error fetching cart:', response.errors);
      return null;
    }

    return response.data?.cart || null;
  },
};

// Export both APIs
export default {
  ...shopifyApi,
  cart: cartApi,
};
