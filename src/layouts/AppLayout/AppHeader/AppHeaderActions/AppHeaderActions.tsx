import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { ProductVersion } from '@/components/ProductVersion/ProductVersion';
import './AppHeaderActions.scss';

export function AppHeaderActions() {
	return (
		<div className='app-header-actions'>
			<LanguageSwitcher />
			<ProductVersion />
		</div>
	);
}
