import { useState, useRef, useEffect } from 'react';
import { Car, ChevronDown, Check } from 'lucide-react';
import { evaPricingData, OTHER_VEHICLE, EVAPricing } from '@/data/evaPricing';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface EVAVehicleSelectorProps {
  matType: '2D' | '3D';
  onVehicleSelect?: (vehicle: EVAPricing | null, isOther: boolean) => void;
}

export const EVAVehicleSelector = ({ matType, onVehicleSelect }: EVAVehicleSelectorProps) => {
  const { language } = useLanguage();
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const translations = {
    cz: {
      selectVehicle: 'Vyberte vaše vozidlo',
      otherVehicle: 'Jiné vozidlo',
      priceOnRequest: 'Cena na dotaz',
      price: 'Cena',
      currency: 'Kč',
      years: 'Roky výroby',
    },
    en: {
      selectVehicle: 'Select your vehicle',
      otherVehicle: 'Other vehicle',
      priceOnRequest: 'Price on request',
      price: 'Price',
      currency: 'CZK',
      years: 'Production years',
    },
    ua: {
      selectVehicle: 'Виберіть ваш автомобіль',
      otherVehicle: 'Інший автомобіль',
      priceOnRequest: 'Ціна за запитом',
      price: 'Ціна',
      currency: 'Kč',
      years: 'Роки випуску',
    },
    ru: {
      selectVehicle: 'Выберите ваш автомобиль',
      otherVehicle: 'Другой автомобиль',
      priceOnRequest: 'Цена по запросу',
      price: 'Цена',
      currency: 'Kč',
      years: 'Годы выпуска',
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

  const handleVehicleSelect = (value: string) => {
    setSelectedVehicle(value);
    setIsOpen(false);

    if (value === OTHER_VEHICLE) {
      onVehicleSelect?.(null, true);
    } else {
      const vehicle = evaPricingData.find(v => v.vehicle === value);
      onVehicleSelect?.(vehicle || null, false);
    }
  };

  const selectedVehicleData = evaPricingData.find(v => v.vehicle === selectedVehicle);
  const price = selectedVehicleData
    ? (matType === '2D' ? selectedVehicleData.price2D : selectedVehicleData.price3D)
    : null;

  const displayValue = selectedVehicle === OTHER_VEHICLE
    ? t.otherVehicle
    : selectedVehicleData
      ? `${selectedVehicleData.vehicle} (${selectedVehicleData.years})`
      : t.selectVehicle;

  return (
    <div className="space-y-4 mt-4">
      <div className="flex items-center gap-2">
        <Car className="w-5 h-5 text-primary" />
        <h3 className="font-display font-bold text-foreground uppercase tracking-wider text-sm">
          {t.selectVehicle}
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
            selectedVehicle ? "text-foreground" : "text-muted-foreground"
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
            {evaPricingData.map((vehicle, index) => (
              <button
                key={vehicle.vehicle}
                type="button"
                onClick={() => handleVehicleSelect(vehicle.vehicle)}
                className={cn(
                  "w-full px-4 py-3 text-left font-body flex items-center justify-between transition-colors",
                  "hover:bg-primary/10",
                  selectedVehicle === vehicle.vehicle && "bg-primary/20",
                  index !== 0 && "border-t border-border/50"
                )}
              >
                <span className="flex items-center gap-3">
                  <span className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                    selectedVehicle === vehicle.vehicle
                      ? "border-primary bg-primary"
                      : "border-muted-foreground/30"
                  )}>
                    {selectedVehicle === vehicle.vehicle && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </span>
                  <span className="text-foreground">{vehicle.vehicle}</span>
                </span>
                <span className="text-muted-foreground text-sm">
                  {vehicle.years}
                </span>
              </button>
            ))}

            {/* Other vehicle option */}
            <button
              type="button"
              onClick={() => handleVehicleSelect(OTHER_VEHICLE)}
              className={cn(
                "w-full px-4 py-3 text-left font-body flex items-center transition-colors border-t-2 border-primary/30",
                "hover:bg-primary/10",
                selectedVehicle === OTHER_VEHICLE && "bg-primary/20"
              )}
            >
              <span className="flex items-center gap-3">
                <span className={cn(
                  "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                  selectedVehicle === OTHER_VEHICLE
                    ? "border-primary bg-primary"
                    : "border-muted-foreground/30"
                )}>
                  {selectedVehicle === OTHER_VEHICLE && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </span>
                <span className="text-foreground font-semibold">{t.otherVehicle}</span>
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Price Display */}
      <div className="p-5 bg-card rounded-lg border-2 border-border min-h-[100px] flex items-center justify-center">
        {!selectedVehicle ? (
          <span className="font-body text-muted-foreground text-center">
            {t.selectVehicle}
          </span>
        ) : selectedVehicle === OTHER_VEHICLE ? (
          <span className="font-display text-2xl font-black text-primary uppercase tracking-wider">
            {t.priceOnRequest}
          </span>
        ) : (
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">{t.price} ({matType})</p>
              <p className="font-display text-4xl font-black text-primary">
                {price?.toLocaleString('cs-CZ')} <span className="text-2xl">{t.currency}</span>
              </p>
            </div>
            {selectedVehicleData && (
              <div className="text-right">
                <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">{t.years}</p>
                <p className="font-display font-bold text-foreground text-xl">
                  {selectedVehicleData.years}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
