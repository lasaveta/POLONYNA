import { defineConfig } from 'astro/config';
import site from './src/content/site.json' with { type: 'json' };

// Адреса сайту вписується в src/content/site.json: "url" — домен, "base" — папка на ньому.
// Для власного домену "base" має бути "/"
export default defineConfig({
  site: site.url,
  base: site.base,
  // Стилі лежать у самій сторінці: перший екран не чекає на окремі файли
  build: { inlineStylesheets: 'always' },
});
