import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { getContent } from '@/content'
import { formatDate, isLocale, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/schema'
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
    path: '/privacy',
    title: content.meta.privacy.title,
    description: content.meta.privacy.description,
  })
}

export default async function PrivacyPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, updatedLabel, updated, sections } = content.privacy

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
          <div className="max-w-3xl">
            <p className="text-xs text-muted-foreground">
              {updatedLabel}: <time dateTime={updated}>{formatDate(updated, locale)}</time>
            </p>

            <div className="mt-10 flex flex-col gap-10">
              {sections.map((section) => (
                <section key={section.title} className="border-t border-border pt-7">
                  <h2 className="text-xl font-semibold leading-[1.6] text-ivory">{section.title}</h2>
                  <div className="mt-3 flex flex-col gap-4 text-[15px] leading-9 text-muted-foreground">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/privacy' },
          ],
          locale,
        )}
      />
    </>
  )
}
