import { AppLayout } from '@/layouts/AppLayout/AppLayout';
import { HomePage } from '@/pages/HomePage/HomePage';
import { createBrowserRouter, Navigate } from 'react-router';

export const router = createBrowserRouter([
	{
		path: '/',
		element: <AppLayout />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: '*', element: <Navigate replace to='/' /> },
		],
	},
]);
