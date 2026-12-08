import { expect, test } from '@playwright/test';

test.use({ locale: 'ru-RU' });

test.describe('Smoke', () => {
	test.beforeEach(async ({ page }) => {
		await page.addInitScript(() => {
			localStorage.clear();
		});
	});

	test('должен открыть главный экран заготовки на русском', async ({ page }) => {
		await page.goto('.');

		await expect(page.getByRole('heading', { level: 1, name: 'Погода' })).toBeVisible();
		await expect(page.getByText('Здесь скоро появится прогноз погоды для вашего региона.')).toBeVisible();
		await expect(page.getByRole('button', { name: /^Count is \d+$/ })).toHaveCount(0);
		await expect(page.getByText('Get started')).toHaveCount(0);
	});
});
