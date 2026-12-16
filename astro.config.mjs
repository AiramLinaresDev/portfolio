// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Pendiente: dominio definitivo. Con `site` se generan canonical y URLs absolutas.
	// site: 'https://example.com',
	i18n: {
		locales: ['es', 'en'],
		defaultLocale: 'es',
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Archivo',
			cssVariable: '--fuente-texto',
			weights: ['400 800'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Arial', 'sans-serif'],
			options: {
				experimental: {
					variableAxis: { wdth: [[62, 125]] },
				},
			},
		},
		{
			provider: fontProviders.google(),
			name: 'Fragment Mono',
			cssVariable: '--fuente-mono',
			weights: ['400'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['ui-monospace', 'Consolas', 'monospace'],
		},
	],
});
