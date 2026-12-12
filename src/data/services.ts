// =============================================================================
// Prestations — Love Coiffure 50.
// RÈGLE : aucune prestation ni aucun prix inventé.
// Le salon ne publie pas de grille tarifaire → `price` est laissé VIDE.
// Pour publier un tarif plus tard : renseigner `price` (ex. "25 €" ou
// "à partir de 30 €") — le design l'affiche automatiquement, rien d'autre à toucher.
// Tant que `price` est vide, la ligne affiche « Sur devis ».
// =============================================================================

export interface ServiceItem {
  name: string;
  /** précision courte, factuelle */
  detail?: string;
  /** TODO CLIENT : tarif réel, optionnel. Vide = « Sur devis ». */
  price?: string;
  /** TODO CLIENT : durée indicative, optionnelle. */
  duration?: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export interface Universe {
  id: string;
  title: string;
  kicker: string;
  tagline: string;
  /** public concerné, affiché en pastilles */
  audience: string[];
  categories: ServiceCategory[];
}

export const pricingNote = 'Tarifs sur demande, selon longueur et technique';

export const universes: Universe[] = [
  {
    id: 'coiffure',
    title: 'Coiffure mixte & afro',
    kicker: 'Univers 01',
    tagline: 'Coupes, dégradés, barbe, couleur et coiffures tressées. Pour tous les types de cheveux.',
    audience: ['Femmes', 'Hommes', 'Enfants'],
    categories: [
      {
        title: 'Coupes & dégradés',
        items: [
          { name: 'Coupe femme', price: '' },
          { name: 'Coupe homme', price: '' },
          { name: 'Coupe enfant', price: '' },
          { name: 'Dégradé', price: '' },
        ],
      },
      {
        title: 'Barbe',
        items: [{ name: 'Taille de barbe', price: '' }],
      },
      {
        title: 'Coiffage & couleur',
        items: [
          { name: 'Brushing', price: '' },
          { name: 'Coloration', price: '' },
        ],
      },
      {
        title: 'Coiffures tressées',
        items: [{ name: 'Coiffure tressée', detail: 'Selon longueur et modèle', price: '' }],
      },
    ],
  },
  {
    id: 'onglerie',
    title: 'Onglerie & beauté',
    kicker: 'Univers 02',
    tagline: 'Le soin des mains et la beauté des pieds, dans le même salon.',
    audience: ['Mains', 'Pieds'],
    categories: [
      {
        title: 'Mains',
        items: [{ name: 'Manucure', detail: 'Soin des mains', price: '' }],
      },
      {
        title: 'Pieds',
        items: [{ name: 'Pédicure', detail: 'Beauté des pieds', price: '' }],
      },
    ],
  },
];
