import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/imgs/potahy_square.webp"
          alt="Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>
      
      {/* Racing stripes decoration */}
      <div className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50" />
      <div className="absolute right-0 top-0 bottom-0 w-1 md:w-2 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="font-body text-sm text-primary font-medium tracking-wide">Premium Quality</span>
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-foreground leading-tight mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {t.hero.title}
          </h1>
          
          {/* Subtitle with gradient */}
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {t.hero.subtitle}
          </h2>

          {/* Description */}
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <Button asChild size="lg" className="font-body font-bold text-base px-8 glow-effect">
              <Link to="/catalogue">
                {t.hero.cta}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-body font-bold text-base px-8 border-primary/30 hover:bg-primary/10">
              <Link to="/catalogue?category=upholstery">
                {t.hero.secondary_cta}
              </Link>
            </Button>
          </div>
        </div>
          <div className="flex justify-center lg:justify-end opacity-0 animate-fade-in" style={{ animationDelay: '0.35s' }}>
            <img
              src="/logo/AUTOCASPER_logo_no_bg_2.webp"
              alt="AUTOCASPER logo"
              className="w-full max-w-[640px] xl:max-w-[720px] h-auto"
              loading="eager"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <span className="font-body text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 text-primary animate-bounce" />
      </div>
    </section>
  );
};
