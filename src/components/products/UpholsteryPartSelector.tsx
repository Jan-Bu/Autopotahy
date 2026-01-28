import { useState, useRef, useEffect } from 'react';
import { Armchair, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface UpholsteryPart {
  id: string;
  name: {
    cz: string;
    en: string;
    ua: string;
    ru: string;
  };
}

const upholsteryParts: UpholsteryPart[] = [
  { id: 'seats', name: { cz: 'Sedadla', en: 'Seats', ua: 'Сидіння', ru: 'Сиденья' } },
  { id: 'ceiling', name: { cz: 'Strop', en: 'Ceiling', ua: 'Стеля', ru: 'Потолок' } },
  { id: 'doors', name: { cz: 'Výplně dveří', en: 'Door panels', ua: 'Обшивка дверей', ru: 'Обшивка дверей' } },
  { id: 'armrests', name: { cz: 'Loketní opěrky', en: 'Armrests', ua: 'Підлокітники', ru: 'Подлокотники' } },
  { id: 'steering', name: { cz: 'Volant', en: 'Steering wheel', ua: 'Кермо', ru: 'Руль' } },
];

interface UpholsteryPartSelectorProps {
  onPartSelect?: (part: UpholsteryPart | null) => void;
}

export const UpholsteryPartSelector = ({ onPartSelect }: UpholsteryPartSelectorProps) => {
  const { language } = useLanguage();
  const [selectedPart, setSelectedPart] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const translations = {
    cz: {
      selectPart: 'Vyberte část vozu',
      priceOnRequest: 'Cena na dotaz',
      part: 'Část vozu',
    },
    en: {
      selectPart: 'Select car part',
      priceOnRequest: 'Price on request',
      part: 'Car part',
    },
    ua: {
      selectPart: 'Виберіть частину авто',
      priceOnRequest: 'Ціна за запитом',
      part: 'Частина авто',
    },
    ru: {
      selectPart: 'Выберите часть авто',
      priceOnRequest: 'Цена по запросу',
      part: 'Часть авто',
    },
  };

  const t = translations[language] || translations.cz;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePartSelect = (partId: string) => {
    setSelectedPart(partId);
    setIsOpen(false);

    const part = upholsteryParts.find(p => p.id === partId);
    onPartSelect?.(part || null);
  };

  const selectedPartData = upholsteryParts.find(p => p.id === selectedPart);

  const displayValue = selectedPartData
    ? selectedPartData.name[language]
    : t.selectPart;

  return (
    <div className="space-y-4 mt-4">
      <div className="flex items-center gap-2">
        <Armchair className="w-5 h-5 text-primary" />
        <h3 className="font-display font-bold text-foreground uppercase tracking-wider text-sm">
          {t.selectPart}
        </h3>
      </div>

      {/* Custom Dropdown */}
      <div ref={dropdownRef} className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-full h-14 px-4 font-body rounded-lg border-2 bg-card flex items-center justify-between transition-all duration-200",
            isOpen ? "border-primary shadow-lg shadow-primary/20" : "border-border hover:border-primary/50",
            selectedPart ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <span className="truncate text-base">{displayValue}</span>
          <ChevronDown className={cn(
            "w-5 h-5 text-primary transition-transform duration-200",
            isOpen && "rotate-180"
          )} />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-card border-2 border-primary/30 rounded-lg shadow-xl shadow-black/50 max-h-[280px] overflow-y-auto custom-scrollbar">
            {upholsteryParts.map((part, index) => (
              <button
                key={part.id}
                type="button"
                onClick={() => handlePartSelect(part.id)}
                className={cn(
                  "w-full px-4 py-3 text-left font-body flex items-center justify-between transition-colors",
                  "hover:bg-primary/10",
                  selectedPart === part.id && "bg-primary/20",
                  index !== 0 && "border-t border-border/50"
                )}
              >
                <span className="flex items-center gap-3">
                  <span className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                    selectedPart === part.id
                      ? "border-primary bg-primary"
                      : "border-muted-foreground/30"
                  )}>
                    {selectedPart === part.id && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </span>
                  <span className="text-foreground">{part.name[language]}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Display */}
      <div className="p-5 bg-card rounded-lg border-2 border-border min-h-[100px] flex items-center justify-center">
        {!selectedPart ? (
          <span className="font-body text-muted-foreground text-center">
            {t.selectPart}
          </span>
        ) : (
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">{t.part}</p>
              <p className="font-display text-xl font-bold text-foreground">
                {selectedPartData?.name[language]}
              </p>
            </div>
            <span className="font-display text-2xl font-black text-primary uppercase tracking-wider">
              {t.priceOnRequest}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
