import { createContext, useContext, useState, type ReactNode } from 'react';
import frTranslations from '../i18n/fr.json';
import enTranslations from '../i18n/en.json';
import { languageService } from '../services/languageService';

type Translations = typeof frTranslations;
type Language = 'fr' | 'en';

const translations: Record<Language, Translations> = {
  fr: frTranslations,
  en: enTranslations,
};

interface LanguageContextType {
  language: Language;
  t: Translations;
  changeLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => languageService.getStoredLanguage());

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    languageService.setStoredLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, t: translations[language], changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
