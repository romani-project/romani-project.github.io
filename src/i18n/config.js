import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
    fallbackLng: 'de',
    lng: 'de',
    resources: {
        en: {
            translations: await import('../locales/en/translations.json')
        },
        de: {
            translations: await import('../locales/de/translations.json')
        }
    },
    ns: ['translations'],
    defaultNS: 'translations'
});

i18n.languages = ['en', 'de'];

export default i18n