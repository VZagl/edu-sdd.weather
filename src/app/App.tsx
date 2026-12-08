import { router } from '@/routes/router';
import { StoresProvider } from '@/stores/StoresProvider';
import { RouterProvider } from 'react-router';

export function App() {
	return (
		<StoresProvider>
			<RouterProvider router={router} />
		</StoresProvider>
	);
}
