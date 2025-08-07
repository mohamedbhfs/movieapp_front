import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import * as RNLocalize from 'react-native-localize';
import en from './locales/en.json';
import fr from './locales/fr.json';

const resources = {
  en: {translation: en},
  fr: {translation: fr},
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    lng: RNLocalize.getLocales()[0].languageCode,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
