import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Cambiar si el sitio pasa a un dominio propio (se usa en canonical y Open Graph)
  site: 'https://my-portfolio-lime-pi-27.vercel.app',
  integrations: [react(), sitemap()],
  output: 'static',
  adapter: vercel(),
  redirects: {
    '/proyects': '/projects',
  },
});
