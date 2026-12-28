// Umami se carga solo si existe PUBLIC_UMAMI_ID (src/layouts/Layout.astro).
interface Window {
	umami?: { track: (evento: string, datos?: Record<string, string>) => void };
}
