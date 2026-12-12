// =============================================================================
// Avis clients — AUCUN avis inventé ni reformulé.
//
// TODO CLIENT : coller ici des avis Google réels, MOT POUR MOT,
// avec le prénom (ou l'initiale) tel qu'affiché sur Google et la date.
// Exemple de format (à supprimer, ne pas publier tel quel) :
//   { text: '…texte exact copié depuis Google…', author: 'Prénom', date: 'Novembre 2026', rating: 5 },
//
// Tant que la liste est vide, le site n'affiche que l'agrégat réel
// (5,0/5 · 65 avis Google) défini dans src/data/site.ts.
// =============================================================================

export interface Review {
  text: string;
  author: string;
  /** date affichée telle quelle, ex. "Novembre 2026" */
  date: string;
  rating: number;
}

export const reviews: Review[] = [];
