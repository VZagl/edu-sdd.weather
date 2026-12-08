import { AppHeader } from '@/layouts/AppLayout/AppHeader/AppHeader';
import { Outlet } from 'react-router';
import './AppLayout.scss';

export function AppLayout() {
	return (
		<div className='app-layout'>
			<AppHeader />
			<main className='app-layout__main'>
				<Outlet />
			</main>
		</div>
	);
}
