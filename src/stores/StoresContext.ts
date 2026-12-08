import { RootStore } from '@/stores/RootStore';
import { createContext } from 'react';

export const StoresContext = createContext<RootStore | null>(null);
