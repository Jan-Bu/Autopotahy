import { useState, useEffect } from 'react';
import { X, Settings, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false
  });
  const { t } = useLanguage();

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = { necessary: true, analytics: true, marketing: true };
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    const rejected = { necessary: true, analytics: false, marketing: false };
    localStorage.setItem('cookieConsent', JSON.stringify(rejected));
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className={cn(
        "w-full max-w-lg bg-card border border-border rounded-2xl overflow-hidden shadow-2xl",
        "animate-slide-up"
      )}>
        {/* Header with racing stripe */}
        <div className="relative bg-gradient-to-r from-primary/20 to-transparent p-6 pb-4">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                {t.cookies.title}
              </h3>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 -mt-1 -mr-2"
              onClick={handleRejectAll}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-6 pt-2">
          <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
            {t.cookies.description}
          </p>

          {/* Customize Panel */}
          {showCustomize && (
            <div className="space-y-4 mb-6 p-4 bg-muted/50 rounded-xl animate-scale-in">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-body font-semibold text-foreground">{t.cookies.necessary}</span>
                  <p className="text-xs text-muted-foreground">Required for website functionality</p>
                </div>
                <Switch checked disabled className="data-[state=checked]:bg-primary" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-body font-semibold text-foreground">{t.cookies.analytics}</span>
                  <p className="text-xs text-muted-foreground">Help us improve our website</p>
                </div>
                <Switch
                  checked={preferences.analytics}
                  onCheckedChange={(checked) => setPreferences(p => ({ ...p, analytics: checked }))}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-body font-semibold text-foreground">{t.cookies.marketing}</span>
                  <p className="text-xs text-muted-foreground">Personalized advertisements</p>
                </div>
                <Switch
                  checked={preferences.marketing}
                  onCheckedChange={(checked) => setPreferences(p => ({ ...p, marketing: checked }))}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {showCustomize ? (
              <Button onClick={handleSavePreferences} className="flex-1 font-body font-semibold">
                <Check className="w-4 h-4 mr-2" />
                {t.cookies.save}
              </Button>
            ) : (
              <>
                <Button onClick={handleAcceptAll} className="flex-1 font-body font-semibold">
                  {t.cookies.accept}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleRejectAll}
                  className="flex-1 font-body font-semibold"
                >
                  {t.cookies.reject}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowCustomize(true)}
                  className="flex-1 font-body font-semibold"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  {t.cookies.customize}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
