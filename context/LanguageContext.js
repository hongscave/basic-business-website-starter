import { useState } from 'react';
import { getTranslations, supportedLocales, languagesConfig } from './constants';

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('tj-language');
      if (saved && supportedLocales.includes(saved)) {
        return saved;
      }
    }
    return 'en';
  });

  const changeLanguage = (lang) => {
    if (supportedLocales.includes(lang)) {
      setLanguage(lang);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tj-language', lang);
      }
    }
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = getTranslations(language);
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return { language, changeLanguage, t, languages: languagesConfig };
}