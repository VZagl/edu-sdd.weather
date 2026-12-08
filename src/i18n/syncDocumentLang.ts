export function syncDocumentLang(locale: string): void {
	document.documentElement.lang = locale.split('-')[0] ?? locale;
}
