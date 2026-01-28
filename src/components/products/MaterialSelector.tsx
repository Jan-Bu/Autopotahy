import { useState, useRef, useEffect } from 'react';
import { Layers, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface Material {
  id: string;
  name: {
    cz: string;
    en: string;
    ua: string;
    ru: string;
  };
}

const materials: Material[] = [
  { id: 'velur', name: { cz: 'Velur', en: 'Velour', ua: 'Велюр', ru: 'Велюр' } },
  { id: 'textil', name: { cz: 'Textil', en: 'Textile', ua: 'Текстиль', ru: 'Текстиль' } },
  { id: 'guma', name: { cz: 'Guma', en: 'Rubber', ua: 'Гума', ru: 'Резина' } },
  { id: 'tpe', name: { cz: 'TPE', en: 'TPE', ua: 'TPE', ru: 'TPE' } },
  { id: 'kuze', name: { cz: 'Kůže', en: 'Leather', ua: 'Шкіра', ru: 'Кожа' } },
  { id: 'eko-kuze', name: { cz: 'Eko-kůže', en: 'Eco-leather', ua: 'Еко-шкіра', ru: 'Эко-кожа' } },
  { id: 'alcantara', name: { cz: 'Alcantara', en: 'Alcantara', ua: 'Алькантара', ru: 'Алькантара' } },
];

interface MaterialSelectorProps {
  onMaterialSelect?: (material: Material | null) => void;
}

export const MaterialSelector = ({ onMaterialSelect }: MaterialSelectorProps) => {
  const { language } = useLanguage();
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const translations = {
    cz: {
      selectMaterial: 'Vyberte materiál',
      priceOnRequest: 'Cena na dotaz',
      material: 'Materiál',
    },
    en: {
      selectMaterial: 'Select material',
      priceOnRequest: 'Price on request',
      material: 'Material',
    },
    ua: {
      selectMaterial: 'Виберіть матеріал',
      priceOnRequest: 'Ціна за запитом',
      material: 'Матеріал',
    },
    ru: {
      selectMaterial: 'Выберите материал',
      priceOnRequest: 'Цена по запросу',
      material: 'Материал',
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

  const handleMaterialSelect = (materialId: string) => {
    setSelectedMaterial(materialId);
    setIsOpen(false);

    const material = materials.find(m => m.id === materialId);
    onMaterialSelect?.(material || null);
  };

  const selectedMaterialData = materials.find(m => m.id === selectedMaterial);

  const displayValue = selectedMaterialData
    ? selectedMaterialData.name[language]
    : t.selectMaterial;

  return (
    <div className="space-y-4 mt-4">
      <div className="flex items-center gap-2">
        <Layers className="w-5 h-5 text-primary" />
        <h3 className="font-display font-bold text-foreground uppercase tracking-wider text-sm">
          {t.selectMaterial}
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
            selectedMaterial ? "text-foreground" : "text-muted-foreground"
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
            {materials.map((material, index) => (
              <button
                key={material.id}
                type="button"
                onClick={() => handleMaterialSelect(material.id)}
                className={cn(
                  "w-full px-4 py-3 text-left font-body flex items-center justify-between transition-colors",
                  "hover:bg-primary/10",
                  selectedMaterial === material.id && "bg-primary/20",
                  index !== 0 && "border-t border-border/50"
                )}
              >
                <span className="flex items-center gap-3">
                  <span className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                    selectedMaterial === material.id
                      ? "border-primary bg-primary"
                      : "border-muted-foreground/30"
                  )}>
                    {selectedMaterial === material.id && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </span>
                  <span className="text-foreground">{material.name[language]}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Display */}
      <div className="p-5 bg-card rounded-lg border-2 border-border min-h-[100px] flex items-center justify-center">
        {!selectedMaterial ? (
          <span className="font-body text-muted-foreground text-center">
            {t.selectMaterial}
          </span>
        ) : (
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">{t.material}</p>
              <p className="font-display text-xl font-bold text-foreground">
                {selectedMaterialData?.name[language]}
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
