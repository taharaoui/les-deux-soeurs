export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Les Deux Soeurs',
  image: 'https://lesdeuxsoeurs.fr/og-image.jpg',
  '@id': 'https://lesdeuxsoeurs.fr',
  url: 'https://lesdeuxsoeurs.fr',
  telephone: '+33123456789',
  email: 'contact@lesdeuxsoeurs.fr',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Paris',
    addressLocality: 'Paris',
    addressRegion: 'Île-de-France',
    postalCode: '75000',
    addressCountry: 'FR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 48.8566,
    longitude: 2.3522,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '10:00',
      closes: '16:00',
    },
  ],
  sameAs: [
    'https://instagram.com/lesdeuxsoeurs',
    'https://facebook.com/lesdeuxsoeurs',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '127',
  },
  priceRange: '€€',
  description:
    'Boutique de décoration spécialisée en ballons d\'anniversaire à Paris. Créations sur-mesure, installations féeriques et ballons premium pour des fêtes inoubliables.',
};

export const serviceStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Décoration de ballons',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Les Deux Soeurs',
  },
  areaServed: {
    '@type': 'City',
    name: 'Paris',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Collections de ballons',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Anniversaire Enfant',
          description: 'Ballons licorne, arc-en-ciel et thèmes féeriques',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Anniversaire Adulte',
          description: 'Élégance et raffinement or et rose',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Baby Shower',
          description: 'Douceur pastel pour accueillir bébé',
        },
      },
    ],
  },
};
