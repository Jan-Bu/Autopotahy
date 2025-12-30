import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { cartApi } from '@/lib/shopify';
import { isShopifyConfigured } from '@/lib/shopify/config';
import type { ShopifyCart } from '@/types/shopify';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
  variantId?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  checkoutUrl: string | null;
  isShopifyCart: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [shopifyCartId, setShopifyCartId] = useState<string | null>(() => {
    return localStorage.getItem('shopifyCartId');
  });

  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const isShopifyCart = isShopifyConfigured();

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (shopifyCartId) {
      localStorage.setItem('shopifyCartId', shopifyCartId);
    } else {
      localStorage.removeItem('shopifyCartId');
    }
  }, [shopifyCartId]);

  const addItem = async (newItem: Omit<CartItem, 'quantity'>) => {
    // For Shopify integration
    if (isShopifyCart && newItem.variantId) {
      try {
        let cart: ShopifyCart | null;

        if (shopifyCartId) {
          // Add to existing cart
          cart = await cartApi.addToCart(shopifyCartId, [
            { merchandiseId: newItem.variantId, quantity: 1 }
          ]);
        } else {
          // Create new cart
          cart = await cartApi.createCart([
            { merchandiseId: newItem.variantId, quantity: 1 }
          ]);
          if (cart) {
            setShopifyCartId(cart.id);
          }
        }

        if (cart) {
          setCheckoutUrl(cart.checkoutUrl);
          // Sync local items with Shopify cart
          syncCartWithShopify(cart);
        }
      } catch (error) {
        console.error('Failed to add item to Shopify cart:', error);
        // Fallback to local cart
        addItemLocally(newItem);
      }
    } else {
      // Local cart (fallback when Shopify not configured)
      addItemLocally(newItem);
    }
  };

  const addItemLocally = (newItem: Omit<CartItem, 'quantity'>) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === newItem.id && item.variant === newItem.variant);
      if (existing) {
        return prev.map(item =>
          item.id === newItem.id && item.variant === newItem.variant
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
    setShopifyCartId(null);
    setCheckoutUrl(null);
  };

  // Helper to sync local cart with Shopify cart
  const syncCartWithShopify = (shopifyCart: ShopifyCart) => {
    const syncedItems: CartItem[] = shopifyCart.lines.edges.map(({ node }) => ({
      id: node.merchandise.product.handle + '-' + node.merchandise.id,
      variantId: node.merchandise.id,
      name: node.merchandise.product.title,
      price: parseFloat(node.merchandise.price.amount),
      image: node.merchandise.image?.url || node.merchandise.product.images.edges[0]?.node.url || '',
      quantity: node.quantity,
      variant: node.merchandise.title !== 'Default Title' ? node.merchandise.title : undefined,
    }));
    setItems(syncedItems);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        checkoutUrl,
        isShopifyCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
