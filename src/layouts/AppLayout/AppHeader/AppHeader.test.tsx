import { APP_VERSION } from '@/appVersion';
import { AppHeader } from '@/layouts/AppLayout/AppHeader/AppHeader';
import { initTestI18n } from '@/test/i18nTestUtils';
import { render, screen } from '@testing-library/react';
import i18n from 'i18next';
import { I18nextProvider } from 'react-i18next';

describe('AppHeader', () => {
	beforeEach(async () => {
		await initTestI18n('ru');
	});

	it('должен показывать версию справа в header', () => {
		render(
			<I18nextProvider i18n={i18n}>
				<AppHeader />
			</I18nextProvider>,
		);

		const header = screen.getByRole('banner');
		const version = screen.getByText(`Версия ${APP_VERSION}`);
		const actions = header.querySelector('.app-header-actions');

		expect(actions).not.toBeNull();
		expect(actions!.contains(version)).toBe(true);
		expect(header.contains(actions)).toBe(true);
	});
});
