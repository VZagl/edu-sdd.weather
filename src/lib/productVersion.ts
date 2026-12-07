/**
 * Формирует отображаемую версию продукта в формате **X.Y.Z.B**.
 *
 * Semver **X.Y.Z** (релиз) и номер сборки **B** хранятся в `package.json` отдельно: `build` не является
 * частью semver. Строку **X.Y.Z.B** в проекте не собирают вручную — только через эту функцию.
 *
 * Типичная цепочка: `package.json` → `vite.config.ts` (`define.__APP_VERSION__`) → `APP_VERSION` в UI.
 *
 * @param semver - релизный номер **X.Y.Z** (поле `version`, валидный semver)
 * @param build - номер сборки **B** — целое ≥ 0 (поле `build` между релизами)
 * @returns строка `semver` + `.` + `build`, например `1.0.0.12`
 *
 * @example
 * formatProductVersion('1.0.0', 0);   // '1.0.0.0'
 * formatProductVersion('1.0.0', 12);  // '1.0.0.12'
 * formatProductVersion('2.3.4', 1);   // '2.3.4.1'
 */
export function formatProductVersion(semver: string, build: number): string {
	return `${semver}.${build}`;
}
