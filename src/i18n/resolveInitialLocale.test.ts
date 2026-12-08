import { LOCALE_STORAGE_KEY } from '@/i18n/constants';
import { resolveInitialLocale } from '@/i18n/resolveInitialLocale';

describe('resolveInitialLocale', () => {
	it('должен предпочитать localStorage перед языком браузера', () => {
		const storage = {
			getItem: (key: string) => (key === LOCALE_STORAGE_KEY ? 'uk' : null),
		};

		expect(resolveInitialLocale(storage, ['ru-RU'])).toBe('uk');
	});

	it('должен сопоставлять язык браузера с поддерживаемой локалью', () => {
		const storage = { getItem: () => null };

		expect(resolveInitialLocale(storage, ['ru-RU'])).toBe('ru');
		expect(resolveInitialLocale(storage, ['uk-UA', 'en-US'])).toBe('uk');
	});

	it('должен возвращать en при неподдерживаемом языке', () => {
		const storage = { getItem: () => null };

		expect(resolveInitialLocale(storage, ['de-DE'])).toBe('en');
	});
});
