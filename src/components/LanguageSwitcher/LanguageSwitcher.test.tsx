import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { LOCALE_STORAGE_KEY } from '@/i18n/constants';
import { initTestI18n } from '@/test/i18nTestUtils';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from 'i18next';
import { I18nextProvider } from 'react-i18next';

describe('LanguageSwitcher', () => {
	beforeEach(async () => {
		localStorage.clear();
		await initTestI18n('ru');
	});

	it('должен менять язык интерфейса и сохранять выбор в localStorage', async () => {
		const user = userEvent.setup();

		render(
			<I18nextProvider i18n={i18n}>
				<LanguageSwitcher />
			</I18nextProvider>,
		);

		await user.selectOptions(screen.getByRole('combobox'), 'en');

		expect(i18n.language).toMatch(/^en/);
		expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
	});
});
