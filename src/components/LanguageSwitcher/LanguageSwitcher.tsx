import { SUPPORTED_LOCALES, type AppLocale } from '@/i18n/constants';
import { persistLocale } from '@/i18n/persistLocale';
import type { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.scss';

function toAppLocale(language: string): AppLocale {
	const primary = language.split('-')[0];
	if (primary === 'ru' || primary === 'en' || primary === 'uk') {
		return primary;
	}
	return 'en';
}

export function LanguageSwitcher() {
	const { i18n, t } = useTranslation();
	const currentLocale = toAppLocale(i18n.language);

	const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
		const nextLocale = event.target.value as AppLocale;
		void i18n.changeLanguage(nextLocale);
		persistLocale(nextLocale);
	};

	return (
		<label className='language-switcher'>
			<span className='language-switcher__label visually-hidden'>{t('languageSwitcher.label')}</span>
			<select
				className='language-switcher__control'
				value={currentLocale}
				onChange={handleChange}
				aria-label={t('languageSwitcher.label')}
			>
				{SUPPORTED_LOCALES.map((locale) => (
					<option key={locale} value={locale}>
						{t(`languageSwitcher.option.${locale}`)}
					</option>
				))}
			</select>
		</label>
	);
}
