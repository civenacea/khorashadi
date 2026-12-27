import type { MetadataRoute } from 'next'
import { ARCH_BASE, PHOTO_BASE } from '@/content/media'
import { fa } from '@/content/fa'
import { localePath, locales } from '@/lib/i18n'
import { BRAND, absoluteUrl } from '@/lib/site'

interface SitemapEntry {
  path: string
  lastModified?: string
  images?: string[]
  priority?: number
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: SitemapEntry[] = [
    {
      path: '/',
      priority: 1,
      images: [PHOTO_BASE.profile.src, absoluteUrl(ARCH_BASE.hero.src), absoluteUrl(BRAND.emblemPng)],
    },
    {
      path: '/about',
      priority: 0.8,
      images: [PHOTO_BASE.facade.src, PHOTO_BASE.downward.src, absoluteUrl(BRAND.emblemPng)],
    },
    { path: '/expertise', priority: 0.8 },
    { path: '/experience', priority: 0.6 },
    { path: '/projects', priority: 0.8 },
    ...fa.projects.items.map((project) => ({
      path: `/projects/${project.slug}`,
      priority: 0.6,
      images: [absoluteUrl(project.cover.src)],
    })),
    {
      path: '/gallery',
      priority: 0.7,
      images: fa.gallery.photos.map((photo) => photo.src),
    },
    { path: '/achievements', priority: 0.6 },
    { path: '/journal', priority: 0.7 },
    ...fa.journal.items.map((article) => ({
      path: `/journal/${article.slug}`,
      lastModified: article.date,
      priority: 0.6,
      images: [absoluteUrl(article.cover.src)],
    })),
    { path: '/contact', priority: 0.9 },
    { path: '/privacy', priority: 0.2 },
  ]

  return locales.flatMap((locale) =>
    entries.map((entry) => ({
      url: absoluteUrl(localePath(locale, entry.path)),
      ...(entry.lastModified ? { lastModified: new Date(entry.lastModified) } : {}),
      changeFrequency: 'monthly' as const,
      priority: entry.priority ?? 0.5,
      alternates: {
        languages: {
          fa: absoluteUrl(localePath('fa', entry.path)),
          en: absoluteUrl(localePath('en', entry.path)),
          'x-default': absoluteUrl(localePath('fa', entry.path)),
        },
      },
      ...(entry.images ? { images: entry.images } : {}),
    })),
  )
}

export const revalidate = 86400
