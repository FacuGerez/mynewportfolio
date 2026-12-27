import { defineConfig } from 'astro/config';
// Import /static for a static site
import vercelStatic from '@astrojs/vercel/static';

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Cambiar si el sitio pasa a un dominio propio (se usa en canonical y Open Graph)
  site: 'https://my-portfolio-lime-pi-27.vercel.app',
  integrations: [react()],
  output: 'static',
  adapter: vercelStatic(),
  redirects: {
    '/proyects': '/projects',
  },
});
