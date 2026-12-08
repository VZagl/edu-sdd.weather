import { APP_VERSION } from '@/appVersion';
import { useTranslation } from 'react-i18next';
import './ProductVersion.scss';

export function ProductVersion() {
	const { t } = useTranslation();

	return <span className='product-version'>{t('header.version', { version: APP_VERSION })}</span>;
}
