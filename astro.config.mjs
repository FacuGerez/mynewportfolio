import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Cambiar si el sitio pasa a un dominio propio (se usa en canonical y Open Graph)
  site: 'https://my-portfolio-lime-pi-27.vercel.app',
  integrations: [react(), sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-AR', en: 'en' } } })],
  output: 'static',
  adapter: vercel(),
  // El español queda en la raíz y el inglés en /en
  i18n: { defaultLocale: 'es', locales: ['es', 'en'] },
  redirects: {
    '/proyects': '/projects',
  },
});
