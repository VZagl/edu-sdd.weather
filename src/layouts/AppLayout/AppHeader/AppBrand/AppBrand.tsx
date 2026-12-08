import { useTranslation } from 'react-i18next';
import './AppBrand.scss';

export function AppBrand() {
	const { t } = useTranslation();

	return <span className='app-brand'>{t('app.title')}</span>;
}
