import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'cz', name: 'Čeština', flag: '🇨🇿' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'ua', name: 'Українська', flag: '🇺🇦' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' }
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { totalItems } = useCart();
  const location = useLocation();

  const currentLang = languages.find(l => l.code === language) || languages[0];

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/catalogue', label: t.nav.catalogue },
    { href: '/contact', label: t.nav.contact }
  ];

  // Calculate max width based on longest label
  const maxLabelLength = Math.max(...navLinks.map(link => link.label.length));
  const navButtonWidth = Math.max(144, maxLabelLength * 10); // 10px per character as base

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 md:h-20">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <span className="font-display font-bold text-primary-foreground text-lg md:text-xl">AS</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-foreground text-lg md:text-xl tracking-wider">AUTO</span>
              <span className="font-display font-bold text-primary text-lg md:text-xl tracking-wider">STYLE</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center h-full">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "font-body font-semibold text-sm uppercase tracking-wider relative h-[calc(100%+4px)] border border-black overflow-hidden group",
                  "transform skew-x-[-30deg]",
                  index > 0 && "-ml-5",
                  isActive(link.href)
                    ? "bg-zinc-700 text-white"
                    : "bg-primary text-white"
                )}
                style={{ width: `${navButtonWidth}px` }}
              >
                {/* Hover background animation - slides up from bottom */}
                {!isActive(link.href) && (
                  <span className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                )}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className={cn(
                    "transform skew-x-[30deg] relative z-10 transition-colors duration-300 -translate-x-1",
                    !isActive(link.href) && "group-hover:text-black"
                  )}>{link.label}</span>
                </span>
                {/* Bottom shadow effect */}
                <span className="absolute left-0 right-0 -bottom-[3px] h-[3px] bg-black/35" />
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Language Selector */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1 px-2 md:px-3"
              >
                <span className="text-lg">{currentLang.flag}</span>
                <ChevronDown className={cn("w-4 h-4 transition-transform", isLangOpen && "rotate-180")} />
              </Button>
              
              {isLangOpen && (
                <>
                  <div className="fixed inset-0" onClick={() => setIsLangOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-lg shadow-lg overflow-hidden min-w-[150px] animate-scale-in">
                    {languages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors font-body",
                          language === lang.code
                            ? "bg-primary/10 text-primary"
                            : "hover:bg-muted text-foreground"
                        )}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="text-sm">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "font-body font-semibold text-base py-3 px-4 rounded-lg transition-colors",
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
