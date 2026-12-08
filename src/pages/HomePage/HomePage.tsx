import { useTranslation } from 'react-i18next';
import './HomePage.scss';

export function HomePage() {
	const { t } = useTranslation();

	return (
		<div className='home-page'>
			<h1>{t('app.title')}</h1>
			<p className='home-page__placeholder'>{t('home.placeholder')}</p>
		</div>
	);
}
