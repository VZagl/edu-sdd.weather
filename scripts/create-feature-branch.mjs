#!/usr/bin/env node
/**
 * Создаёт feature-ветку от актуальной develop (или main).
 * Использование: node scripts/create-feature-branch.mjs <change-id> [--prefix feat|fix|chore] [--no-fetch]
 */
import { spawnSync } from 'node:child_process';

const PREFIXES = new Set(['feat', 'fix', 'chore']);
const CHANGE_ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function runGit(args, options = {}) {
	const result = spawnSync('git', args, {
		encoding: 'utf8',
		stdio: options.inheritStderr ? ['inherit', 'pipe', 'inherit'] : ['inherit', 'pipe', 'pipe'],
		...options,
	});
	if (result.status !== 0) {
		const err = (result.stderr || result.stdout || '').trim();
		throw new Error(err || `git ${args.join(' ')} завершился с кодом ${result.status}`);
	}
	return (result.stdout || '').trim();
}

function parseArgs(argv) {
	let prefix = 'feat';
	let fetch = true;
	const positional = [];

	for (let i = 0; i < argv.length; i += 1) {
		const arg = argv[i];
		if (arg === '--prefix') {
			prefix = argv[++i] ?? '';
			continue;
		}
		if (arg === '--no-fetch') {
			fetch = false;
			continue;
		}
		if (arg.startsWith('--')) {
			throw new Error(`Неизвестный аргумент: ${arg}`);
		}
		positional.push(arg);
	}

	if (!PREFIXES.has(prefix)) {
		throw new Error(`--prefix должен быть одним из: ${[...PREFIXES].join(', ')}`);
	}

	const changeId = positional[0];
	if (!changeId) {
		throw new Error('Укажите change-id: pnpm branch:feature -- <change-id>');
	}
	if (!CHANGE_ID_RE.test(changeId)) {
		throw new Error(`change-id должен быть в kebab-case: ${changeId}`);
	}

	return { changeId, prefix, fetch };
}

function branchExists(name) {
	const out = runGit(['branch', '--list', name]);
	return out.split('\n').some((line) => line.trim().replace(/^\*?\s*/, '') === name);
}

function resolveBaseBranch() {
	for (const name of ['develop', 'main']) {
		try {
			runGit(['rev-parse', '--verify', name]);
			return name;
		} catch {
			// next
		}
	}
	throw new Error('Не найдена локальная ветка develop или main');
}

function main() {
	const { changeId, prefix, fetch } = parseArgs(process.argv.slice(2));
	const branchName = `${prefix}/${changeId}`;

	runGit(['rev-parse', '--git-dir']);

	if (branchExists(branchName)) {
		throw new Error(`Ветка уже существует: ${branchName}. Переключитесь: git checkout ${branchName}`);
	}

	const baseLocal = resolveBaseBranch();

	if (fetch) {
		try {
			runGit(['fetch', 'origin'], { inheritStderr: true });
		} catch {
			console.warn('Предупреждение: git fetch origin не удался; продолжаем с локальными ветками.');
		}
	}

	runGit(['checkout', baseLocal]);

	try {
		runGit(['pull', 'origin', baseLocal]);
	} catch {
		console.warn(`Предупреждение: pull origin ${baseLocal} не удался; ветка создаётся от текущего HEAD.`);
	}

	runGit(['checkout', '-b', branchName]);

	console.log(`Готово: ветка ${branchName} (база: ${baseLocal})`);
}

try {
	main();
} catch (error) {
	const message = error instanceof Error ? error.message : String(error);
	console.error(`Ошибка: ${message}`);
	process.exit(1);
}
