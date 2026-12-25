// @ts-check

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// Vercel sets this to the site's production domain during a build. Astro uses it for the
// sitemap, the RSS feed and share links. Local builds fall back to localhost.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = domain ? `https://${domain}` : 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [mdx(), react(), sitemap()],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
