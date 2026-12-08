import { App } from '@/app/App';
import { initI18n } from '@/i18n/initI18n';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.scss';

async function bootstrap(): Promise<void> {
	await initI18n();

	createRoot(document.getElementById('root')!).render(
		<StrictMode>
			<App />
		</StrictMode>,
	);
}

void bootstrap();
