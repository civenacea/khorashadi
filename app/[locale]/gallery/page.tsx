import type { Metadata } from 'next'
import { Info } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/contact-band'
import { GalleryGrid } from '@/components/gallery-grid'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd, imageGalleryJsonLd } from '@/lib/schema'
import { buildMetadata } from '@/lib/site'

type PageProps = { params: Promise<{ locale: string }> }

async function resolveLocale(params: PageProps['params']): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const content = getContent(locale)

  return buildMetadata({
    locale,
    path: '/gallery',
    title: content.meta.gallery.title,
    description: content.meta.gallery.description,
    image: {
      src: content.gallery.photos[0].src,
      alt: content.gallery.photos[0].alt,
      width: content.gallery.photos[0].width,
      height: content.gallery.photos[0].height,
    },
  })
}

export default async function GalleryPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, photos } = content.gallery

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={page.eyebrow}
        label={page.label}
        title={page.title}
        lead={page.lead}
        crumbs={[
          { name: content.common.home, path: '/' },
          { name: page.eyebrow },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="mb-10 flex max-w-3xl items-start gap-3 text-sm leading-8 text-muted-foreground">
            <Info className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
            <span>{page.note}</span>
          </p>

          <GalleryGrid
            locale={locale}
            photos={photos}
            labels={{ open: page.open, close: page.close, prev: page.prev, next: page.next }}
          />
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={imageGalleryJsonLd(
          locale,
          '/gallery',
          photos.map((photo) => ({
            src: photo.src,
            alt: photo.alt,
            caption: photo.caption,
            width: photo.width,
            height: photo.height,
          })),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/gallery' },
          ],
          locale,
        )}
      />
    </>
  )
}
