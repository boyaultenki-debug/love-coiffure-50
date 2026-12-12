# Love Coiffure 50 — Site vitrine

Site vitrine du salon **Love Coiffure 50** (coiffure mixte & afro, onglerie — Guillotière, Lyon 7e).
Stack : [Astro](https://astro.build) + TypeScript, zéro framework client, images optimisées
automatiquement (AVIF/WebP responsive, lazy-loading), rendu 100 % statique.

## Démarrer

```bash
npm install
npm run dev       # serveur de développement (http://localhost:4321)
npm run build     # build de production dans /dist
npm run preview   # prévisualiser le build
```

## Structure

```
src/
  data/        site.ts (coordonnées, horaires, note), services.ts (prestations),
               gallery.ts (photos + placeholders), reviews.ts (avis verbatim)
  components/  Header, Footer, CallBar (bouton Appeler mobile), OpenStatus,
               CallButton, Rating, HoursTable, WeekBars, ServiceUniverse,
               Gallery (+ lightbox), Reviews, PageHead, CtaFinal, Logo, Icon
  layouts/     BaseLayout (SEO, Open Graph, JSON-LD, polices, transitions, reveal)
  lib/         hours.ts (ouvert/fermé à l'heure de Paris), schema.ts (JSON-LD), url.ts
  pages/       index, prestations, realisations, salon, contact, mentions-legales, 404,
               robots.txt.ts (généré depuis le domaine)
  assets/      gallery/ (photos du salon, optimisées au build)
  styles/      global.css (design system noir & orange)
public/        favicon.svg/png, apple-touch-icon, icon-192/512, og-image.png, site.webmanifest
scripts/       og.html, icon.html (sources des visuels Open Graph et des icônes)
```

**Une info = un seul fichier.** Horaires, téléphone, adresse et note sont dans
`src/data/site.ts` : header, footer, badges, tableau d'horaires, indicateur
« Ouvert maintenant » et JSON-LD se mettent à jour d'eux-mêmes.

## Fidélité des données

- **Prix** : aucun prix publié ni inventé. Chaque prestation de `services.ts` a un champ
  `price` vide, ce qui affiche « Sur devis » avec la mention « Tarifs sur demande, selon
  longueur et technique ». Pour publier un tarif : remplir `price` (ex. `'à partir de 25 €'`),
  le design s'adapte tout seul.
- **Avis** : `reviews.ts` est vide. Seul l'agrégat réel s'affiche (5,0/5 · 65 avis Google).
  Pour ajouter des avis : les coller **mot pour mot** depuis Google, avec le prénom et la date ;
  ils apparaissent automatiquement sous l'agrégat.
- **Photos** : les 7 photos de `src/assets/gallery/` sont des réalisations réelles fournies
  par le client. Les visuels onglerie sont des placeholders graphiques (`placeholder: true`
  dans `gallery.ts`).
- **Équipe / histoire** : rien n'a été inventé (TODO dans `src/pages/salon.astro`).
- **Prestations** : seules celles indiquées par le client sont listées.

## Design

- Palette : `#0B0B0B` / `#111` (fonds), `#161616` (surfaces), `#F5F2EE` (texte),
  `#FF6A1A` (orange signature), dégradé `#FF6A1A → #FFB020` utilisé deux fois seulement
  (gros « 50 » du hero, bloc d'appel final).
- Contrastes AA : orange sur noir 6,9:1. **Texte noir sur boutons orange** (le blanc sur
  orange ne passe pas : 2,9:1).
- Polices auto-hébergées (Google Fonts via Fontsource, `font-display: swap`, préchargées) :
  **Big Shoulders Display** (titres) et **Manrope** (texte).
- Indicateur « Ouvert maintenant / Fermé » calculé en JS à l'heure de Paris
  (changement d'heure géré), rafraîchi chaque minute.
- View Transitions (`<ClientRouter />`) avec header et barre d'appel persistants ;
  reveal au scroll ; tout est désactivé si `prefers-reduced-motion`.
- Lighthouse mobile (preview locale) : 100 / 100 / 100 / 100 sur toutes les pages
  sauf Réalisations (98 en performance, image en tête de galerie).

## Visuels (Open Graph et icônes)

`public/og-image.png` (1200×630) et les icônes PNG sont rendus depuis `scripts/og.html`
et `scripts/icon.html` avec Chrome headless, par exemple :

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --window-size=1200,630 --screenshot="$PWD/public/og-image.png" "file://$PWD/scripts/og.html"
```

Le favicon `public/favicon.svg` est dessiné en tracés (aucune police requise).

## ⚠️ À fournir / vérifier par le client avant mise en ligne

- [ ] **Nom de domaine** final : constantes `SITE` et `BASE` dans `astro.config.mjs`
      (canonical, Open Graph, JSON-LD, sitemap et robots.txt en dépendent). Actuellement
      sur GitHub Pages.
- [ ] **Photos onglerie** (manucure, pédicure) : remplacer les 3 placeholders de
      `src/data/gallery.ts` et renseigner `ongleriePhoto` (carte « Onglerie » de l'accueil).
- [ ] **Accord des personnes photographiées** : la photo `barbe-au-salon.png` montre des
      visages reconnaissables (coiffeur et clients). Obtenir leur accord écrit, sinon retirer
      la ligne dans `gallery.ts`. Plus largement, confirmer les droits sur toutes les photos.
- [ ] **Photos en plus haute définition** : les originaux fournis font environ 700 px de large ;
      des fichiers plus grands donneront une lightbox plus nette.
- [ ] **Tarifs réels** (optionnel) : champ `price` dans `src/data/services.ts`.
- [ ] **Prestations** : confirmer la liste, et si les locks, twists ou waves visibles sur
      les photos doivent apparaître comme prestations à part.
- [ ] **Avis Google verbatim** (2-3, avec prénom et date) : `src/data/reviews.ts`.
- [ ] **Lien exact de la fiche Google** (`mapsUrl` dans `site.ts`) : pour l'instant c'est un
      lien de recherche construit à partir de l'adresse.
- [ ] **Mentions légales** (`src/pages/mentions-legales.astro`) : raison sociale, forme
      juridique, capital, SIRET, RCS, TVA, e-mail, responsable de la publication, hébergeur.
- [ ] **Médiateur de la consommation** (obligatoire) : nom et coordonnées.
- [ ] **Histoire du salon / équipe** (optionnel) : TODO dans `src/pages/salon.astro`.
- [ ] **Réseaux sociaux** (optionnel) : `social` dans `site.ts`.

## Informations vérifiées

- Adresse : 97 Grande Rue de la Guillotière, 69007 Lyon
- Accès : métro Saxe-Gambetta (B, D) · tram T1 Guillotière – Gabriel Péri
- Téléphone : 07 53 70 44 28 (réservation par téléphone uniquement)
- Horaires : lundi → samedi 10h–22h · dimanche 15h–22h
- Note : 5,0/5 · 65 avis Google

## Note SEO

Le JSON-LD déclare `HairSalon` + `NailSalon` avec adresse, téléphone, horaires et
`aggregateRating`. Google n'affiche généralement pas les étoiles d'un `aggregateRating`
publié par l'établissement lui-même, mais la donnée reste valide. Le classement local
dépend surtout de la fiche Google Business Profile.

## Déploiement

**En ligne :** https://boyaultenki-debug.github.io/love-coiffure-50/ (GitHub Pages, branche `gh-pages`).

Pour publier une mise à jour :

```bash
npm run deploy   # build puis push de /dist sur la branche gh-pages (en ligne en 1 à 2 min)
```

Penser aussi à pousser le code source sur `main` (`git push`).

Le site étant 100 % statique, il se déploie aussi sur Netlify, Cloudflare Pages, Vercel ou
tout hébergement de fichiers (dossier `/dist`).

**Passage au vrai domaine :** dans `astro.config.mjs`, mettre `SITE` sur le domaine
(ex. `https://www.love-coiffure-50.fr`) et `BASE` sur `'/'`. Tous les liens internes passent
par `withBase()`, donc rien d'autre à modifier.
