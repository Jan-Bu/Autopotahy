import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';

const Cart = () => {
  const { t } = useLanguage();
  const { items, removeItem, updateQuantity, totalPrice, totalItems, checkoutUrl, isShopifyCart } = useCart();

  return (
    <>
      <Helmet>
        <title>{t.cart.title} | AutoStyle Covers</title>
      </Helmet>
      <Layout>
        <div className="min-h-screen bg-background py-8">
          <div className="container mx-auto px-4">
            <h1 className="font-display text-3xl md:text-4xl font-black text-foreground mb-8">
              {t.cart.title}
            </h1>

            {items.length === 0 ? (
              <div className="text-center py-16 bg-card border border-border rounded-2xl">
                <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="font-display text-xl font-bold text-foreground mb-2">
                  {t.cart.empty}
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  Start adding products to your cart
                </p>
                <Button asChild>
                  <Link to="/catalogue">
                    {t.cart.continueShopping}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                  {items.map(item => (
                    <div 
                      key={item.id}
                      className="flex gap-4 bg-card border border-border rounded-xl p-4"
                    >
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-foreground truncate">
                          {item.name}
                        </h3>
                        {item.variant && (
                          <div className="flex items-center gap-2 mt-1">
                            <span 
                              className="w-4 h-4 rounded-full border border-border"
                              style={{ backgroundColor: item.variant }}
                            />
                          </div>
                        )}
                        <div className="font-display text-lg font-bold text-primary mt-2">
                          {item.price.toLocaleString()} Kč
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-8 h-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="font-display font-bold w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-8 h-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
                    <h2 className="font-display text-xl font-bold text-foreground mb-4">
                      Order Summary
                    </h2>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between font-body text-muted-foreground">
                        <span>Items ({totalItems})</span>
                        <span>{totalPrice.toLocaleString()} Kč</span>
                      </div>
                      <div className="flex justify-between font-body text-muted-foreground">
                        <span>Shipping</span>
                        <span className="text-green-500">Free</span>
                      </div>
                      <div className="border-t border-border pt-3 flex justify-between">
                        <span className="font-display font-bold text-foreground">
                          {t.cart.total}
                        </span>
                        <span className="font-display text-xl font-black text-primary">
                          {totalPrice.toLocaleString()} Kč
                        </span>
                      </div>
                    </div>

                    {isShopifyCart && checkoutUrl ? (
                      <Button
                        className="w-full font-body font-bold mb-3"
                        size="lg"
                        onClick={() => window.location.href = checkoutUrl}
                      >
                        {t.cart.checkout}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <>
                        <Button
                          className="w-full font-body font-bold mb-3"
                          size="lg"
                          disabled
                        >
                          {t.cart.checkout}
                        </Button>

                        <p className="font-body text-xs text-center text-muted-foreground">
                          {isShopifyCart
                            ? 'Loading checkout...'
                            : 'Please configure Shopify in .env file to enable checkout'}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Cart;
