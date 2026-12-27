import type { Metadata } from 'next'
import { languageTag, localePath, type Locale } from './i18n'

export const SITE_URL = 'https://khorashadizadeh.ir'

export const SITE_NAME: Record<Locale, string> = {
  fa: 'سید علی خراشادی زاده',
  en: 'Seyed Ali Khorashadizadeh',
}

/** Official brand assets derived from the uploaded portrait emblem. */
export const BRAND = {
  emblem: '/brand/emblem.webp',
  emblemPng: '/brand/emblem.png',
  mark: '/brand/mark.png',
  avatar: '/brand/profile-avatar.webp',
} as const

/** Spelling variants of the owner's name, for search keywords and Person.alternateName. */
export const NAME_VARIANTS: Record<Locale, string[]> = {
  fa: [
    'مهندس سید علی خراشادی زاده',
    'سید علی خراشادی زاده',
    'مهندس علی خراشادی زاده',
    'علی خراشادی زاده',
    'Seyed Ali Khorashadizadeh',
    'Seyyed Ali Khorashadi Zadeh',
    'Seyed Ali Khorashadi Zadeh',
    'Ali Khorashadi Zadeh',
  ],
  en: [
    'Seyyed Ali Khorashadizadeh',
    'Seyyed Ali Khorashadi Zadeh',
    'Seyed Ali Khorashadi Zadeh',
    'Ali Khorashadizadeh',
    'Ali Khorashadi Zadeh',
    'مهندس سید علی خراشادی زاده',
    'سید علی خراشادی زاده',
  ],
}

export interface ImageMeta {
  src: string
  alt: string
  width?: number
  height?: number
}

export const OG_IMAGES: Record<Locale, ImageMeta> = {
  fa: {
    src: '/og/og-fa.png',
    alt: 'سید علی خراشادی زاده — مهندس عمران و معمار ارشد',
    width: 1200,
    height: 630,
  },
  en: {
    src: '/og/og-en.png',
    alt: 'Seyed Ali Khorashadizadeh — Civil Engineer & Senior Architect',
    width: 1200,
    height: 630,
  },
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

interface BuildMetadataInput {
  locale: Locale
  /** App path without locale prefix, e.g. "/about" or "/projects/slug". */
  path: string
  title: string
  description: string
  image?: ImageMeta
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const canonical = absoluteUrl(localePath(locale, path))
  const faUrl = absoluteUrl(localePath('fa', path))
  const enUrl = absoluteUrl(localePath('en', path))
  const socialImage = image ?? OG_IMAGES[locale]
  const imageUrl = absoluteUrl(socialImage.src)

  return {
    // Each page title is already complete, so bypass the layout's title template.
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: {
        'fa-IR': faUrl,
        fa: faUrl,
        en: enUrl,
        'x-default': faUrl,
      },
    },
    openGraph: {
      type,
      title,
      description,
      url: canonical,
      siteName: SITE_NAME[locale],
      locale: locale === 'fa' ? 'fa_IR' : 'en_US',
      alternateLocale: locale === 'fa' ? 'en_US' : 'fa_IR',
      images: [
        {
          url: imageUrl,
          width: socialImage.width ?? 1200,
          height: socialImage.height ?? 630,
          alt: socialImage.alt,
        },
      ],
      ...(type === 'article' && publishedTime ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

/** Absolute URL for JSON-LD and share links. */
export function pageUrl(locale: Locale, path: string): string {
  return absoluteUrl(localePath(locale, path))
}

export function htmlLang(locale: Locale): string {
  return languageTag(locale)
}
