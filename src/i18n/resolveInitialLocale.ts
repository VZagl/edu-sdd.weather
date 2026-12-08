import { LOCALE_STORAGE_KEY, SUPPORTED_LOCALES, type AppLocale } from '@/i18n/constants';

function isAppLocale(value: string): value is AppLocale {
	return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

function matchLocaleFromTag(tag: string): AppLocale | null {
	const primary = tag.toLowerCase().split('-')[0];
	if (primary === 'ru' || primary === 'en' || primary === 'uk') {
		return primary;
	}
	return null;
}

export function resolveInitialLocale(
	storage: Pick<Storage, 'getItem'> = localStorage,
	languages: readonly string[] = typeof navigator !== 'undefined'
		? [...navigator.languages, navigator.language].filter((tag): tag is string => Boolean(tag))
		: [],
): AppLocale {
	const stored = storage.getItem(LOCALE_STORAGE_KEY);
	if (stored && isAppLocale(stored)) {
		return stored;
	}

	for (const tag of languages) {
		const matched = matchLocaleFromTag(tag);
		if (matched) {
			return matched;
		}
	}

	return 'en';
}
