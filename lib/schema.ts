import { PHOTO_BASE } from '@/content/media'
import { languageTag, localePath, type Locale } from './i18n'
import { BRAND, SITE_URL, absoluteUrl } from './site'

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

export const CONTACT_INFO = {
  email: 'contact.civena@gmail.com',
  telephone: '+989158641510',
}

export function personId() {
  return PERSON_ID
}

export function personJsonLd(
  locale: Locale,
  profile: {
    name: string
    alternateName: string | string[]
    jobTitle: string
    description: string
    knowsAbout: string[]
  },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: profile.name,
    alternateName: profile.alternateName,
    jobTitle: profile.jobTitle,
    description: profile.description,
    url: absoluteUrl(localePath(locale, '/')),
    image: [PHOTO_BASE.profile.src, PHOTO_BASE.downward.src, PHOTO_BASE.facade.src],
    logo: absoluteUrl(BRAND.emblemPng),
    email: `mailto:${CONTACT_INFO.email}`,
    telephone: CONTACT_INFO.telephone,
    knowsAbout: profile.knowsAbout,
    knowsLanguage: ['fa', 'en'],
  }
}

export function websiteJsonLd(locale: Locale, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name,
    description,
    url: absoluteUrl(localePath(locale, '/')),
    inLanguage: languageTag(locale),
    publisher: { '@id': PERSON_ID },
  }
}

export function profilePageJsonLd(locale: Locale, name: string, path = '/') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(localePath(locale, path)),
    name,
    inLanguage: languageTag(locale),
    mainEntity: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  }
}

export function collectionPageJsonLd(
  locale: Locale,
  path: string,
  page: { name: string; description: string; items: { name: string; path: string }[] },
) {
  const url = absoluteUrl(localePath(locale, path))
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: languageTag(locale),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: page.items.length,
      itemListElement: page.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteUrl(localePath(locale, item.path)),
      })),
    },
  }
}

export function articleJsonLd(
  locale: Locale,
  article: {
    slug: string
    title: string
    excerpt: string
    date: string
    category: string
    cover: { src: string; width: number; height: number }
    authorName: string
  },
) {
  const url = absoluteUrl(localePath(locale, `/journal/${article.slug}`))
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: languageTag(locale),
    articleSection: article.category,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: [absoluteUrl(article.cover.src)],
    author: { '@id': PERSON_ID, '@type': 'Person', name: article.authorName, url: SITE_URL },
    publisher: { '@id': PERSON_ID },
  }
}

export function creativeWorkJsonLd(
  locale: Locale,
  project: {
    slug: string
    title: string
    excerpt: string
    category: string
    role: string
    cover: { src: string; alt: string }
  },
) {
  const url = absoluteUrl(localePath(locale, `/projects/${project.slug}`))
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.excerpt,
    url,
    genre: project.category,
    inLanguage: languageTag(locale),
    image: absoluteUrl(project.cover.src),
    creator: { '@id': PERSON_ID },
    contributor: { '@id': PERSON_ID, role: project.role },
  }
}

export function imageGalleryJsonLd(
  locale: Locale,
  path: string,
  photos: { src: string; alt: string; caption?: string; width: number; height: number }[],
) {
  const page = absoluteUrl(localePath(locale, path))
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    url: page,
    name: 'Seyed Ali Khorashadizadeh — Gallery',
    inLanguage: languageTag(locale),
    image: photos.map((photo) => ({
      '@type': 'ImageObject',
      contentUrl: photo.src,
      url: photo.src,
      name: photo.caption ?? photo.alt,
      description: photo.alt,
      caption: photo.caption ?? photo.alt,
      width: photo.width,
      height: photo.height,
      creator: { '@id': PERSON_ID },
    })),
  }
}
