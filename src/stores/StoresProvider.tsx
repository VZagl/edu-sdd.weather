import { RootStore } from '@/stores/RootStore';
import { StoresContext } from '@/stores/StoresContext';
import type { ReactNode } from 'react';

const rootStore = new RootStore();

export function StoresProvider({ children }: { children: ReactNode }) {
	return <StoresContext.Provider value={rootStore}>{children}</StoresContext.Provider>;
}
