// =============================================================================
// Galerie — réalisations RÉELLES du salon (photos fournies par le client).
// Les fichiers sont dans src/assets/gallery/ et optimisés automatiquement
// (AVIF/WebP responsive) par Astro.
//
// Ajouter une photo : déposer le fichier dans src/assets/gallery/ puis
// ajouter une ligne ci-dessous (file + alt descriptif + tag).
//
// Les entrées `placeholder: true` n'ont PAS encore de photo : elles s'affichent
// comme des visuels noir/orange neutres. TODO CLIENT : fournir les photos
// correspondantes, puis remplacer `placeholder: true` par `file: '…'`.
// =============================================================================
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export type GalleryTag = 'locks' | 'waves' | 'degrade' | 'barbe' | 'onglerie';

export const tagLabels: Record<GalleryTag, string> = {
  locks: 'Locks & twists',
  waves: 'Waves',
  degrade: 'Dégradés',
  barbe: 'Barbe',
  onglerie: 'Onglerie',
};

interface PhotoEntry {
  file: string;
  alt: string;
  tag: GalleryTag;
  /** mis en avant sur l'accueil */
  feature?: boolean;
  /** TODO : true si des visages sont reconnaissables → accord écrit requis */
  identifiable?: boolean;
}

interface PlaceholderEntry {
  placeholder: true;
  /** nom de la photo attendue (pour s'y retrouver) */
  name: string;
  alt: string;
  tag: GalleryTag;
}

type Entry = PhotoEntry | PlaceholderEntry;

const entries: Entry[] = [
  { file: 'waves-contour-net.png', alt: 'Waves sur cheveux courts avec contour net au rasoir', tag: 'waves', feature: true },
  { file: 'locks-twist-depart.png', alt: 'Départ de locks en twists, contour de front dessiné', tag: 'locks', feature: true },
  { file: 'boucles-degrade-taper.png', alt: 'Boucles sur le dessus et dégradé bas sur les côtés', tag: 'degrade', feature: true },
  { file: 'twists-coils-degrade.png', alt: 'Twists courts sur le dessus avec dégradé et contour', tag: 'locks', feature: true },
  { file: 'waves-degrade-profil.png', alt: 'Waves de profil avec dégradé progressif', tag: 'waves' },
  { file: 'locks-depart-contour.png', alt: 'Locks en départ avec raie de contour et dégradé', tag: 'locks' },
  // TODO CLIENT : visages reconnaissables (coiffeur et clients) → obtenir
  // l'accord écrit des personnes photographiées, sinon supprimer cette ligne.
  { file: 'barbe-au-salon.png', alt: 'Taille de barbe au salon, contour tracé à la main', tag: 'barbe', identifiable: true },

  // --- Placeholders : photos à fournir -------------------------------------
  { placeholder: true, name: 'onglerie-manucure-1', alt: 'Photo à venir : manucure', tag: 'onglerie' },
  { placeholder: true, name: 'onglerie-manucure-2', alt: 'Photo à venir : soin des mains', tag: 'onglerie' },
  { placeholder: true, name: 'onglerie-pedicure-1', alt: 'Photo à venir : pédicure', tag: 'onglerie' },
];

function resolve(file: string): ImageMetadata {
  const match = files[`../assets/gallery/${file}`];
  if (!match) throw new Error(`Image galerie introuvable : ${file}`);
  return match.default;
}

export type GalleryPhoto = PhotoEntry & { kind: 'photo'; src: ImageMetadata };
export type GalleryPlaceholder = PlaceholderEntry & { kind: 'placeholder' };
export type GalleryItem = GalleryPhoto | GalleryPlaceholder;

export const gallery: GalleryItem[] = entries.map((e) =>
  'placeholder' in e
    ? { ...e, kind: 'placeholder' as const }
    : { ...e, kind: 'photo' as const, src: resolve(e.file) },
);

export const photos = gallery.filter((g): g is GalleryPhoto => g.kind === 'photo');
export const featured = photos.filter((p) => p.feature);

/** Visuels utilisés hors galerie */
export const heroPhoto = resolve('waves-contour-net.png');
export const coiffurePhoto = resolve('locks-twist-depart.png');
/** TODO CLIENT : photo onglerie pour la carte « Onglerie & beauté » (placeholder graphique en attendant). */
export const ongleriePhoto: ImageMetadata | null = null;
