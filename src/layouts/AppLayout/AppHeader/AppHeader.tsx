import { AppBrand } from '@/layouts/AppLayout/AppHeader/AppBrand/AppBrand';
import { AppHeaderActions } from '@/layouts/AppLayout/AppHeader/AppHeaderActions/AppHeaderActions';
import './AppHeader.scss';

export function AppHeader() {
	return (
		<header className='app-header'>
			<AppBrand />
			<AppHeaderActions />
		</header>
	);
}
