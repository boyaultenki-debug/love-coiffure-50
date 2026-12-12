// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// =============================================================================
// DOMAINE DU SITE — constante unique.
// Actuellement : GitHub Pages. TODO CLIENT : remplacer par le domaine définitif
// (et remettre BASE à '/') au moment du passage sur le vrai nom de domaine.
// Elle alimente : URLs canoniques, Open Graph, JSON-LD, sitemap.xml et robots.txt.
// =============================================================================
const SITE = 'https://boyaultenki-debug.github.io';

// Sous-dossier éventuel (ex. GitHub Pages : '/love-coiffure-50'). '/' sinon.
const BASE = '/love-coiffure-50';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
