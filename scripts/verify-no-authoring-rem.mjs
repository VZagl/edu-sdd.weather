#!/usr/bin/env node
/**
 * Fail if numeric rem literals appear in product style sources (authoring must use px).
 * Scope: all .scss and .css under src/ — not TS or TSX (print/popup may keep rem).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const srcDir = join(root, 'src');
const pattern = /\d*\.?\d+rem\b/;

function walkStyleFiles(dir, out) {
	for (const name of readdirSync(dir)) {
		const abs = join(dir, name);
		if (statSync(abs).isDirectory()) {
			walkStyleFiles(abs, out);
			continue;
		}
		if (name.endsWith('.scss') || name.endsWith('.sass') || name.endsWith('.css')) {
			out.push(abs);
		}
	}
}

const files = [];
walkStyleFiles(srcDir, files);

const violations = [];

for (const abs of files) {
	const rel = relative(root, abs).replaceAll('\\', '/');
	const text = readFileSync(abs, 'utf8');
	const match = pattern.exec(text);
	if (match) {
		const line = text.slice(0, match.index).split('\n').length;
		violations.push({ rel, line, sample: match[0] });
	}
}

if (violations.length > 0) {
	console.error(
		'verify:css-units — найдены литералы rem в авторских стилях (ожидается px; rem только после PostCSS для типографики):',
	);
	for (const v of violations.sort((a, b) => a.rel.localeCompare(b.rel))) {
		console.error(`  - ${v.rel}:${v.line} (${v.sample})`);
	}
	process.exit(1);
}

console.log('verify:css-units — OK');
