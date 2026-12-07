import { expect, test } from '@playwright/test';

test.describe('Smoke', () => {
	test('должен открыть главный экран приложения', async ({ page }) => {
		await page.goto('.');

		await expect(page.getByRole('heading', { level: 1, name: 'Get started' })).toBeVisible();
	});

	test('должен увеличивать счётчик по клику', async ({ page }) => {
		await page.goto('.');

		const counter = page.getByRole('button', { name: /^Count is \d+$/ });
		await expect(counter).toHaveText('Count is 0');
		await counter.click();
		await expect(counter).toHaveText('Count is 1');
	});
});
