import type { AppLocale } from '@/i18n/constants';
import en from '@/i18n/locales/en.json';
import ru from '@/i18n/locales/ru.json';
import uk from '@/i18n/locales/uk.json';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export async function initTestI18n(locale: AppLocale = 'ru'): Promise<void> {
	await i18n.use(initReactI18next).init({
		resources: {
			ru: { translation: ru },
			en: { translation: en },
			uk: { translation: uk },
		},
		lng: locale,
		fallbackLng: 'en',
		supportedLngs: ['ru', 'en', 'uk'],
		interpolation: {
			escapeValue: false,
		},
	});
}
