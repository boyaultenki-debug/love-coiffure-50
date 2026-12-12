// JSON-LD schema.org (HairSalon + NailSalon), alimenté par src/data/site.ts.
import { site } from '../data/site';

export function salonJsonLd(siteUrl: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': ['HairSalon', 'NailSalon'],
    '@id': new URL('/#salon', siteUrl).href,
    name: site.name,
    description: site.description,
    url: siteUrl.href,
    image: new URL('/og-image.png', siteUrl).href,
    telephone: site.phoneIntl.replace(/\s/g, ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${h.schemaDay}`,
        opens: h.open,
        closes: h.close,
      })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value.toFixed(1),
      bestRating: String(site.rating.best),
      reviewCount: site.rating.count,
    },
    hasMap: site.mapsUrl,
  };
}
