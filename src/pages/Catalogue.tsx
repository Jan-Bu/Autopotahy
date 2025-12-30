import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { Grid, List, SlidersHorizontal } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | 'floorMats' | 'upholstery';
type SortOption = 'newest' | 'name';

const Catalogue = () => {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: products = [], isLoading, error } = useShopifyProducts();

  const initialCategory = searchParams.get('category') as CategoryFilter || 'all';
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: t.categories.all },
    { key: 'floorMats', label: t.categories.floorMats },
    { key: 'upholstery', label: t.categories.upholstery }
  ];

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    let filtered = [...products];

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    // Sort
    switch (sortBy) {
      case 'name':
        filtered.sort((a, b) => a.name[language].localeCompare(b.name[language]));
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return filtered;
  }, [products, activeCategory, sortBy, language]);

  const handleCategoryChange = (category: CategoryFilter) => {
    setActiveCategory(category);
    if (category === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  return (
    <>
      <Helmet>
        <title>{t.nav.catalogue} | AutoStyle Covers</title>
        <meta name="description" content={t.meta.description} />
      </Helmet>
      <Layout>
        <div className="min-h-screen bg-background">
          {/* Header */}
          <div className="bg-card border-b border-border py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-foreground">
                {t.nav.catalogue}
              </h1>
              <p className="font-body text-muted-foreground mt-2">
                {filteredProducts.length} {t.categories.all.toLowerCase()}
              </p>
            </div>
          </div>

          <div className="container mx-auto px-4 py-8">
            {/* Loading State */}
            {isLoading && (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded mb-6">
                <p className="font-body">Failed to load products. Please try again later.</p>
              </div>
            )}

            {/* Filters Bar */}
            {!isLoading && !error && (
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 flex-1">
                {categories.map(cat => (
                  <Button
                    key={cat.key}
                    variant={activeCategory === cat.key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleCategoryChange(cat.key)}
                    className="font-body font-semibold"
                  >
                    {cat.label}
                  </Button>
                ))}
              </div>

              {/* Sort & View */}
              <div className="flex gap-2 items-center">
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-[180px] font-body">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Nejnovější</SelectItem>
                    <SelectItem value="name">Název A-Z</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border border-border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(viewMode === 'grid' && 'bg-muted')}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(viewMode === 'list' && 'bg-muted')}
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            )}

            {/* Products Grid */}
            {!isLoading && !error && (
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid' 
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            )}>
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ProductCard product={product} language={language} />
                </div>
              ))}
            </div>
            )}

            {!isLoading && !error && filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="font-body text-muted-foreground text-lg">
                  V této kategorii nebyly nalezeny žádné produkty.
                </p>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Catalogue;
