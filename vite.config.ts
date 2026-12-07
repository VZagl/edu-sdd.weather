import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { formatProductVersion } from './src/lib/productVersion.ts';

const require = createRequire(import.meta.url);
const pkg = require('./package.json') as { version: string; build?: number };
const buildNumber =
	typeof pkg.build === 'number' && Number.isInteger(pkg.build) && pkg.build >= 0 ? pkg.build : 0;
const appVersion = formatProductVersion(pkg.version, buildNumber);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const cpuCount = typeof os.availableParallelism === 'function' ? os.availableParallelism() : os.cpus().length;
const testMaxWorkers = cpuCount > 2 ? cpuCount - 2 : 1;

// https://vite.dev/config/
export default defineConfig(() => ({
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},
	base: '/',
	define: {
		__APP_VERSION__: JSON.stringify(appVersion),
	},
	plugins: [react()],
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: ['./vitest.setup.ts'],
		include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
		maxWorkers: testMaxWorkers,
		testTimeout: 30_000,
		hookTimeout: 30_000,
	},
}));
