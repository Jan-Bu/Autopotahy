import { createContext, useContext, useState, useEffect, ReactNode, FC } from 'react';

import en from '@/locales/en.json';
import cz from '@/locales/cz.json';
import ua from '@/locales/ua.json';
import ru from '@/locales/ru.json';

export type Language = 'en' | 'cz' | 'ua' | 'ru';

type TranslationType = typeof en;

const translations: Record<Language, TranslationType> = { en, cz, ua, ru };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language;
    return saved && translations[saved] ? saved : 'cz';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language === 'cz' ? 'cs' : language;
  }, [language]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
