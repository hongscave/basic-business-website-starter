import { getTranslations } from './translations';

export const supportedLocales = ['en', 'cn', 'tw', 'jp', 'es', 'de', 'fr', 'kr'];

export function getTranslations(locale = 'en') {
  const translations = {
    en: require('./en.json'),
    cn: require('./cn.json'),
    tw: require('./tw.json'),
    jp: require('./jp.json'),
    es: require('./es.json'),
    de: require('./de.json'),
    fr: require('./fr.json'),
    kr: require('./kr.json'),
  };
  return translations[locale] || translations.en;
}