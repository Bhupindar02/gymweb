import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

export const PLACEHOLDER_DOMAIN = 'https://utkalfitnessclub.com';

export default defineConfig({
  site: PLACEHOLDER_DOMAIN,
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    preact(),
    sitemap(),
  ],
  vite: {
    ssr: {
      noExternal: ['lenis', 'gsap'],
    },
  },
});
