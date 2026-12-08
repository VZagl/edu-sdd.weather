export const LOCALE_STORAGE_KEY = 'edu-sdd.weather.locale';

export const SUPPORTED_LOCALES = ['ru', 'en', 'uk'] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];
