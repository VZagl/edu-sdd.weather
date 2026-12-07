import { describe, expect, it } from 'vitest';
import { formatProductVersion } from './productVersion';

describe('formatProductVersion', () => {
	it('должен форматировать semver и сборку 0 как X.Y.Z.0', () => {
		expect(formatProductVersion('1.0.0', 0)).toBe('1.0.0.0');
	});

	it('должен добавлять инкрементированный номер сборки B', () => {
		expect(formatProductVersion('1.0.0', 12)).toBe('1.0.0.12');
	});

	it('должен сохранять semver без изменения', () => {
		expect(formatProductVersion('2.3.4', 1)).toBe('2.3.4.1');
	});
});
