import { Link } from 'react-router-dom';
import { Eye, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Product } from '@/data/products';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  language: Language;
}

export const ProductCard = ({ product, language }: ProductCardProps) => {
  const { t } = useLanguage();

  const name = product.name[language];

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = '/contact';
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group block bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-primary text-primary-foreground font-body font-bold text-xs">
              NEW
            </Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="secondary"
            className="w-9 h-9 bg-background/90 hover:bg-primary hover:text-primary-foreground"
            onClick={handleContactClick}
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="w-9 h-9 bg-background/90 hover:bg-primary hover:text-primary-foreground"
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>

        {/* Color swatches */}
        {product.colors.length > 0 && (
          <div className="absolute bottom-3 left-3 flex gap-1">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full border-2 border-background shadow-sm"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 4 && (
              <div className="w-4 h-4 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                <span className="text-[8px] font-bold text-muted-foreground">+{product.colors.length - 4}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
          {name}
        </h3>
        
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl font-black text-primary">
            {t.products.priceOnRequest}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className={cn(
            "inline-flex items-center gap-1 text-xs font-body",
            product.inStock ? "text-green-500" : "text-destructive"
          )}>
            <span className={cn(
              "w-1.5 h-1.5 rounded-full",
              product.inStock ? "bg-green-500" : "bg-destructive"
            )} />
            {product.inStock ? t.products.inStock : t.products.outOfStock}
          </span>
        </div>
      </div>
    </Link>
  );
};
