/**
 * Увеличивает поле `build` в package.json на 1 (релизная гигиена — docs/common/workflow.md#release-hygiene).
 * Запуск: node scripts/increment-build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const pkgPath = path.resolve(import.meta.dirname, '..', 'package.json');
const raw = fs.readFileSync(pkgPath, 'utf8');
const pkg = JSON.parse(raw);

const current =
	typeof pkg.build === 'number' && Number.isInteger(pkg.build) && pkg.build >= 0 ? pkg.build : 0;
pkg.build = current + 1;

fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, '\t')}\n`, 'utf8');
console.log(`build: ${current} → ${pkg.build}`);
