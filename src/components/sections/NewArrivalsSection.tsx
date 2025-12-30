import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { products } from '@/data/products';

export const NewArrivalsSection = () => {
  const { t, language } = useLanguage();
  
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 border border-primary/10 rounded-full" />
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-32 h-32 border border-primary/20 rounded-full" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
              {t.newArrivals.subtitle}
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2">
              {t.newArrivals.title}
            </h2>
          </div>
          <Button asChild variant="ghost" className="self-start md:self-auto font-body font-semibold group">
            <Link to="/catalogue?filter=new">
              {t.newArrivals.viewAll}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} language={language} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
