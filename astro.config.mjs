import { defineConfig } from 'astro/config';
import site from './src/content/site.json' with { type: 'json' };

// Домен сайту вписується в src/content/site.json → "url"
export default defineConfig({
  site: site.url || undefined,
});
