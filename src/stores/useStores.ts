import type { RootStore } from '@/stores/RootStore';
import { StoresContext } from '@/stores/StoresContext';
import { useContext } from 'react';

export function useStores(): RootStore {
	const store = useContext(StoresContext);
	if (!store) {
		throw new Error('useStores вызывается вне StoresProvider');
	}
	return store;
}
