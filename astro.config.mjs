// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://growthbro.pe',
	trailingSlash: 'never',
	// Los scripts van en archivos propios, nunca dentro del HTML: así lo exige la CSP de public/_headers.
	vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-inter',
			weights: ['400 700'],
			styles: ['normal'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Source Serif 4',
			cssVariable: '--font-source-serif',
			weights: [600],
			styles: ['normal'],
			fallbacks: ['Georgia', 'serif'],
		},
	],
});
