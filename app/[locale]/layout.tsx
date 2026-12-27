import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bodoni_Moda, Vazirmatn } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { AnalyticsScripts } from '@/components/analytics-scripts'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getContent } from '@/content'
import { SITE_VERIFICATION } from '@/lib/analytics'
import { direction, isLocale, locales, type Locale } from '@/lib/i18n'
import { NAME_VARIANTS, OG_IMAGES, SITE_NAME, SITE_URL } from '@/lib/site'
import '../globals.css'

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
})

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const KEYWORDS: Record<Locale, string[]> = {
  fa: [
    ...NAME_VARIANTS.fa,
    'مهندس عمران',
    'معمار ارشد',
    'مهندس ناظر ساختمان',
    'نظارت سازه',
    'طراحی معماری',
    'خدمات مهندسی ساختمان',
    'مدیریت پروژه‌های ساختمانی',
  ],
  en: [
    ...NAME_VARIANTS.en,
    'Civil Engineer',
    'Senior Architect',
    'Structural Engineering',
    'Construction Supervision',
    'Architectural Design',
    'Construction Management',
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : 'fa'
  const content = getContent(locale)

  const verification: Metadata['verification'] = {}
  if (SITE_VERIFICATION.google) verification.google = SITE_VERIFICATION.google
  if (SITE_VERIFICATION.bing) verification.other = { 'msvalidate.01': SITE_VERIFICATION.bing }

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: content.meta.home.title,
      template: `%s | ${content.meta.siteName}`,
    },
    description: content.meta.home.description,
    applicationName: content.meta.siteName,
    authors: [{ name: content.profile.name, url: SITE_URL }],
    creator: content.profile.name,
    publisher: content.profile.name,
    category: locale === 'fa' ? 'مهندسی عمران و معماری' : 'Civil Engineering & Architecture',
    keywords: KEYWORDS[locale],
    alternates: {
      languages: { 'fa-IR': SITE_URL, fa: SITE_URL, en: `${SITE_URL}/en`, 'x-default': SITE_URL },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME[locale],
      locale: locale === 'fa' ? 'fa_IR' : 'en_US',
      title: content.meta.home.title,
      description: content.meta.home.description,
      url: locale === 'fa' ? SITE_URL : `${SITE_URL}/en`,
      images: [
        {
          url: OG_IMAGES[locale].src,
          width: OG_IMAGES[locale].width,
          height: OG_IMAGES[locale].height,
          alt: OG_IMAGES[locale].alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.home.title,
      description: content.meta.home.description,
      images: [OG_IMAGES[locale].src],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [
        { url: '/brand/icon-16.png', sizes: '16x16', type: 'image/png' },
        { url: '/brand/icon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/brand/icon-48.png', sizes: '48x48', type: 'image/png' },
        { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    formatDetection: { telephone: true, address: false, email: true },
    ...(Object.keys(verification).length ? { verification } : {}),
  }
}

export const viewport: Viewport = {
  themeColor: '#090909',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()

  const locale: Locale = raw
  const content = getContent(locale)

  return (
    <html
      lang={locale === 'fa' ? 'fa-IR' : 'en'}
      dir={direction(locale)}
      className={`${vazirmatn.variable} ${bodoni.variable} bg-background`}
    >
      <body className="min-h-svh bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only z-[120] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {content.common.skipToContent}
        </a>

        <SiteHeader locale={locale} content={content} />

        <main id="main">{children}</main>

        <SiteFooter locale={locale} content={content} />

        {process.env.NODE_ENV === 'production' && <Analytics />}
        <AnalyticsScripts />
      </body>
    </html>
  )
}
