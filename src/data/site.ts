// =============================================================================
// Informations du salon — VÉRIFIÉES. Ne rien inventer ici.
// Une info = un seul endroit : tout le site (pages, footer, JSON-LD,
// indicateur « Ouvert maintenant ») lit ce fichier.
// =============================================================================

export interface DayHours {
  /** libellé affiché */
  day: string;
  /** 0 = dimanche … 6 = samedi (convention JavaScript Date.getDay) */
  jsDay: number;
  /** code schema.org */
  schemaDay: string;
  /** "HH:MM" — null si fermé */
  open: string | null;
  close: string | null;
}

export const site = {
  name: 'Love Coiffure 50',
  tagline: 'Coiffure mixte & afro · Onglerie',
  description:
    'Salon de coiffure mixte & afro et onglerie à la Guillotière, Lyon 7e. Ouvert 7j/7 jusqu’à 22h.',
  address: {
    street: '97 Grande Rue de la Guillotière',
    postalCode: '69007',
    city: 'Lyon',
    district: 'Lyon 7e · Guillotière',
    country: 'FR',
  },
  access: [
    { mode: 'Métro', detail: 'Saxe-Gambetta', lines: ['B', 'D'] },
    { mode: 'Tram', detail: 'Guillotière – Gabriel Péri', lines: ['T1'] },
  ],
  phone: '07 53 70 44 28',
  phoneHref: 'tel:+33753704428',
  phoneIntl: '+33 7 53 70 44 28',
  /** Agrégat Google — afficher UNIQUEMENT cet agrégat (aucun avis inventé). */
  rating: { value: 5.0, display: '5,0', best: 5, count: 65, source: 'avis Google' },
  booking: 'Réservation par téléphone uniquement',
  hours: [
    { day: 'Lundi', jsDay: 1, schemaDay: 'Monday', open: '10:00', close: '22:00' },
    { day: 'Mardi', jsDay: 2, schemaDay: 'Tuesday', open: '10:00', close: '22:00' },
    { day: 'Mercredi', jsDay: 3, schemaDay: 'Wednesday', open: '10:00', close: '22:00' },
    { day: 'Jeudi', jsDay: 4, schemaDay: 'Thursday', open: '10:00', close: '22:00' },
    { day: 'Vendredi', jsDay: 5, schemaDay: 'Friday', open: '10:00', close: '22:00' },
    { day: 'Samedi', jsDay: 6, schemaDay: 'Saturday', open: '10:00', close: '22:00' },
    { day: 'Dimanche', jsDay: 0, schemaDay: 'Sunday', open: '15:00', close: '22:00' },
  ] satisfies DayHours[],
  /** Résumé court réutilisé dans les badges */
  lateLabel: 'Ouvert jusqu’à 22h',
  weekLabel: 'Ouvert 7j/7 jusqu’à 22h',
  /**
   * Liens Google Maps construits à partir de l'adresse (aucune clé API).
   * TODO CLIENT : remplacer `mapsUrl` par le lien exact de la fiche Google
   * (bouton « Partager » sur Google Maps) pour pointer directement vers les avis.
   */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Love+Coiffure+50+97+Grande+Rue+de+la+Guilloti%C3%A8re+69007+Lyon',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=97+Grande+Rue+de+la+Guilloti%C3%A8re+69007+Lyon',
  mapEmbed:
    'https://maps.google.com/maps?q=97+Grande+Rue+de+la+Guilloti%C3%A8re,+69007+Lyon&z=17&output=embed',
  /** TODO CLIENT : réseaux sociaux (Instagram, TikTok…) — laisser vide si aucun. */
  social: {} as Record<string, string>,
} as const;

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

/** "10:00" → "10h", "10:30" → "10h30" */
export function formatTime(t: string): string {
  const [h, m] = t.split(':');
  return `${Number(h)}h${m === '00' ? '' : m}`;
}
