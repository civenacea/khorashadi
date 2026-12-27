import type { Metadata } from 'next'
import { Info } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/article-card'
import { ContactBand } from '@/components/contact-band'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd, collectionPageJsonLd } from '@/lib/schema'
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
    path: '/journal',
    title: content.meta.journal.title,
    description: content.meta.journal.description,
    image: {
      src: content.journal.items[0].cover.src,
      alt: content.journal.items[0].cover.alt,
      width: content.journal.items[0].cover.width,
      height: content.journal.items[0].cover.height,
    },
  })
}

export default async function JournalPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, items } = content.journal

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
          <div className="flex max-w-4xl items-start gap-4 border border-gold/30 bg-gold/[0.04] p-6">
            <Info className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
            <p className="text-sm leading-8 text-ivory/85">{page.notice}</p>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {items.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 2) * 0.07}>
                <ArticleCard locale={locale} article={article} readMore={content.common.readMore} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={collectionPageJsonLd(locale, '/journal', {
          name: page.title,
          description: page.lead,
          items: items.map((article) => ({ name: article.title, path: `/journal/${article.slug}` })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/journal' },
          ],
          locale,
        )}
      />
    </>
  )
}
