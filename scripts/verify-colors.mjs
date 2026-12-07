#!/usr/bin/env node
/**
 * Fail, if $color-* appears outside the theme palette chain (allowlist).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const srcDir = join(root, 'src');
const allowlist = new Set(['src/styles/_colors.scss', 'src/styles/_themes.scss']);
const pattern = /\$color-/;

function walkScss(dir, out) {
	for (const name of readdirSync(dir)) {
		const abs = join(dir, name);
		if (statSync(abs).isDirectory()) {
			walkScss(abs, out);
			continue;
		}
		if (name.endsWith('.scss') || name.endsWith('.sass')) {
			out.push(abs);
		}
	}
}

const files = [];
walkScss(srcDir, files);

const violations = [];

for (const abs of files) {
	const rel = relative(root, abs).replaceAll('\\', '/');
	if (allowlist.has(rel)) {
		continue;
	}
	const text = readFileSync(abs, 'utf8');
	if (pattern.test(text)) {
		violations.push(rel);
	}
}

if (violations.length > 0) {
	console.error('verify:colors — найден $color-* вне allowlist (_colors.scss, _themes.scss):');
	for (const f of violations.sort()) {
		console.error(`  - ${f}`);
	}
	process.exit(1);
}

console.log('verify:colors — OK');
