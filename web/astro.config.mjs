import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // IMPORTANTE (SEO): cambiar por el dominio real cuando lo haya
  // (p. ej. https://kikolareo.com). El sitemap, las canonical y el
  // robots.txt se generan a partir de esta URL.
  site: 'https://kikolareo.com',
  integrations: [
    sitemap({
      // Fuera del sitemap: gracias, las páginas legales y la página de pruebas y la copia de la portada (llevan noindex)
      filter: (page) =>
        !['/gracias', '/aviso-legal', '/privacidad', '/prueba', '/portada-anterior'].some((r) => page.includes(r)),
    }),
  ],
  trailingSlash: 'ignore',
});
