import type { AppLocale } from '@/i18n/constants';
import en from '@/i18n/locales/en.json';
import ru from '@/i18n/locales/ru.json';
import uk from '@/i18n/locales/uk.json';
import { resolveInitialLocale } from '@/i18n/resolveInitialLocale';
import { syncDocumentLang } from '@/i18n/syncDocumentLang';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

function toAppLocale(language: string): AppLocale {
	const primary = language.split('-')[0];
	if (primary === 'ru' || primary === 'en' || primary === 'uk') {
		return primary;
	}
	return 'en';
}

export async function initI18n(): Promise<typeof i18n> {
	const locale = resolveInitialLocale();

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

	syncDocumentLang(i18n.language);
	i18n.on('languageChanged', (language) => {
		syncDocumentLang(toAppLocale(language));
	});

	return i18n;
}
