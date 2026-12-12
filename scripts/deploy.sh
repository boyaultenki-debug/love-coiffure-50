#!/bin/sh
# Publie le build sur la branche gh-pages (GitHub Pages).
# Usage : npm run deploy
set -e
npm run build
cd dist
touch .nojekyll                      # indispensable : le dossier _astro commence par « _ »
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Déploiement $(date '+%Y-%m-%d %H:%M')"
git push -f "$(cd .. && git remote get-url origin)" gh-pages
rm -rf .git
echo "Publié sur GitHub Pages (mise à jour en 1 à 2 minutes)."
