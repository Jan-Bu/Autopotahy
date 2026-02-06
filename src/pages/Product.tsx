import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, MessageCircle, Check, Truck, Shield, RotateCcw } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useShopifyProduct } from '@/hooks/useShopifyProducts';
import { cn } from '@/lib/utils';
import { EVAVehicleSelector } from '@/components/products/EVAVehicleSelector';
import { MaterialSelector } from '@/components/products/MaterialSelector';
import { UpholsteryPartSelector } from '@/components/products/UpholsteryPartSelector';

const Product = () => {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  const { data: product, isLoading, error } = useShopifyProduct(id || '');

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">Produkt nenalezen</h1>
          <Button asChild>
            <Link to="/catalogue">Zpět do katalogu</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const name = product.name[language];
  const description = product.description[language];

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  return (
    <>
      <Helmet>
        <title>{name} | AUTOCASPER</title>
        <meta name="description" content={description} />
      </Helmet>
      <Layout>
        <div className="min-h-screen bg-background py-8">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <Link 
              to="/catalogue" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-body"
            >
              <ChevronLeft className="w-4 h-4" />
              Zpět do katalogu
            </Link>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Images */}
              <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-card border border-border">
                  <img
                    src={product.images[selectedImage]}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                  {product.isNew && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground font-body font-bold">
                      NEW
                    </Badge>
                  )}
                </div>
                
                {product.images.length > 1 && (
                  <div className="flex gap-2">
                    {product.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={cn(
                          "w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors",
                          selectedImage === index ? "border-primary" : "border-border hover:border-primary/50"
                        )}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-6">
                <div>
                  <h1 className="font-display text-3xl md:text-4xl font-black text-foreground mb-2">
                    {name}
                  </h1>
                  {/* Show appropriate selector based on product type */}
                  {product.id === 'eva-002' || product.id === 'eva-003' ? (
                    // 2D and 3D EVA mats with vehicle price selector
                    <EVAVehicleSelector matType={product.id === 'eva-002' ? '2D' : '3D'} />
                  ) : product.id === 'floor-001' ? (
                    // Classic floor mats with material selector
                    <MaterialSelector />
                  ) : product.id === 'up-002' ? (
                    // Partial upholstery with part selector
                    <UpholsteryPartSelector />
                  ) : (
                    // Everything else (classic EVA, complete upholstery) - price on request
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-3xl font-black text-primary">
                        {t.products.priceOnRequest}
                      </span>
                    </div>
                  )}
                </div>

                <p className="font-body text-muted-foreground leading-relaxed">
                  {description}
                </p>

                {/* Colors */}
                {product.colors.length > 0 && (
                  <div>
                    <h3 className="font-display font-bold text-foreground mb-3">
                      {t.products.colors}
                    </h3>
                    <div className="flex gap-2">
                      {product.colors.map((color, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedColor(index)}
                          className={cn(
                            "w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center",
                            selectedColor === index 
                              ? "border-primary scale-110" 
                              : "border-border hover:scale-105"
                          )}
                          style={{ backgroundColor: color }}
                        >
                          {selectedColor === index && (
                            <Check className={cn(
                              "w-5 h-5",
                              color === '#1a1a1a' || color === '#333333' ? "text-white" : "text-black"
                            )} />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Material */}
                <div className="flex items-center gap-4 py-4 border-y border-border">
                  <div>
                    <span className="font-body text-sm text-muted-foreground">{t.products.materials}</span>
                    <p className="font-display font-bold text-foreground">{product.material}</p>
                  </div>
                </div>

                {/* Compatibility */}
                <div>
                  <h3 className="font-display font-bold text-foreground mb-2">
                    {t.products.compatibility}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.compatibility.map((car, index) => (
                      <Badge key={index} variant="secondary" className="font-body">
                        {car}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Stock Status */}
                <div className={cn(
                  "flex items-center gap-2 font-body",
                  product.inStock ? "text-green-500" : "text-destructive"
                )}>
                  <span className={cn(
                    "w-2 h-2 rounded-full",
                    product.inStock ? "bg-green-500" : "bg-destructive"
                  )} />
                  {product.inStock ? t.products.inStock : t.products.outOfStock}
                </div>

                {/* Contact Button */}
                <Button 
                  size="lg" 
                  className="w-full font-body font-bold text-lg h-14"
                  onClick={handleContactClick}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t.products.contactUs}
                </Button>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-4 bg-card rounded-xl border border-border">
                    <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
                    <span className="font-body text-xs text-muted-foreground">Doprava zdarma</span>
                  </div>
                  <div className="text-center p-4 bg-card rounded-xl border border-border">
                    <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
                    <span className="font-body text-xs text-muted-foreground">Záruka 2 roky</span>
                  </div>
                  <div className="text-center p-4 bg-card rounded-xl border border-border">
                    <RotateCcw className="w-6 h-6 text-primary mx-auto mb-2" />
                    <span className="font-body text-xs text-muted-foreground">Na míru</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Product;
