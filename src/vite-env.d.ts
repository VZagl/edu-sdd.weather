/// <reference types="vite/client" />

/** Версия приложения, подставляемая Vite через `define` из package.json. */
declare const __APP_VERSION__: string;

interface ImportMetaEnv {
	readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
