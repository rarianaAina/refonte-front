const LANGUAGE_STORAGE_KEY = 'radian_language';

export const languageService = {
  getStoredLanguage: (): 'fr' | 'en' => {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return (stored === 'en' ? 'en' : 'fr') as 'fr' | 'en';
  },

  setStoredLanguage: (language: 'fr' | 'en'): void => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }
};
