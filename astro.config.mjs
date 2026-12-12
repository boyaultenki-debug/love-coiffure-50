// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// =============================================================================
// DOMAINE DU SITE — constante unique.
// TODO CLIENT : remplacer par le nom de domaine définitif avant la mise en ligne.
// Elle alimente : URLs canoniques, Open Graph, JSON-LD, sitemap.xml et robots.txt.
// =============================================================================
const SITE = 'https://www.love-coiffure-50.fr';

// Sous-dossier éventuel (ex. GitHub Pages : '/love-coiffure-50'). '/' sinon.
const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
