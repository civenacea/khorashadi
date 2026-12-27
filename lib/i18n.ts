export const locales = ['fa', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fa'

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function direction(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'fa' ? 'rtl' : 'ltr'
}

export function languageTag(locale: Locale): string {
  return locale === 'fa' ? 'fa-IR' : 'en'
}

/**
 * Public URL for a locale + app path.
 * Persian (the primary language) is unprefixed; English lives under /en.
 */
export function localePath(locale: Locale, path = '/'): string {
  const suffix = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  if (locale === 'fa') return suffix || '/'
  return `/en${suffix}`
}

/** Same page, other locale — used by the language switcher. */
export function alternatePath(locale: Locale, pathname: string): string {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  return localePath(locale, stripped)
}

const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export function localizeDigits(value: string, locale: Locale): string {
  if (locale !== 'fa') return value
  return value.replace(/\d/g, (digit) => persianDigits[Number(digit)])
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(iso))
}
