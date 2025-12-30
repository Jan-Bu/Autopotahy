import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ReviewsSection = () => {
  const { t } = useLanguage();

  const reviews = [
    { ...t.reviews.review1, rating: 5 },
    { ...t.reviews.review2, rating: 5 },
    { ...t.reviews.review3, rating: 5 },
    { ...t.reviews.review4, rating: 5 }
  ];

  return (
    <section className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
            {t.reviews.subtitle}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2">
            {t.reviews.title}
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group relative bg-background border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="font-display font-bold text-foreground">
                  {review.name}
                </div>
                <div className="font-body text-xs text-primary">
                  {review.car}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
