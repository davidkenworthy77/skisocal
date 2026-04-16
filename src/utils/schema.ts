import { siteConfig } from '../data/site-config';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    sameAs: Object.values(siteConfig.social),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { '@type': 'Organization', name: siteConfig.name },
  };
}

export function buildSkiResortSchema(resort: {
  name: string;
  description: string;
  city?: string;
  state?: string;
  lat?: number;
  lng?: number;
  phone?: string;
  website?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SkiResort',
    name: resort.name,
    description: resort.description,
    ...(resort.city && {
      address: {
        '@type': 'PostalAddress',
        addressLocality: resort.city,
        addressRegion: resort.state || 'CA',
        addressCountry: 'US',
      },
    }),
    ...(resort.lat &&
      resort.lng && {
        geo: {
          '@type': 'GeoCoordinates',
          latitude: resort.lat,
          longitude: resort.lng,
        },
      }),
    ...(resort.phone && { telephone: resort.phone }),
    ...(resort.website && { url: resort.website }),
    ...(resort.image && { image: resort.image }),
  };
}

export function buildArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  image?: string;
  type?: 'BlogPosting' | 'NewsArticle' | 'Article';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': article.type || 'BlogPosting',
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.datePublished,
    ...(article.dateModified && { dateModified: article.dateModified }),
    author: {
      '@type': 'Person',
      name: article.author || siteConfig.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(article.image && { image: article.image }),
  };
}

export function buildFAQSchema(
  questions: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function buildItemListSchema(
  items: { name: string; url: string; position: number }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item) => ({
      '@type': 'ListItem',
      position: item.position,
      name: item.name,
      url: item.url,
    })),
  };
}
