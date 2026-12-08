import { LOCALE_STORAGE_KEY, type AppLocale } from '@/i18n/constants';

export function persistLocale(locale: AppLocale, storage: Pick<Storage, 'setItem'> = localStorage): void {
	storage.setItem(LOCALE_STORAGE_KEY, locale);
}
