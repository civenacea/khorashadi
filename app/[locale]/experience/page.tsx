import type { Metadata } from 'next'
import { Info } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/contact-band'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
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
    path: '/experience',
    title: content.meta.experience.title,
    description: content.meta.experience.description,
  })
}

export default async function ExperiencePage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, entries, extras } = content.experience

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

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex max-w-4xl items-start gap-4 border border-gold/30 bg-gold/[0.04] p-6">
            <Info className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
            <p className="text-sm leading-8 text-ivory/85">{page.notice}</p>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <SectionHeading locale={locale} title={page.entriesTitle} titleClassName="text-2xl sm:text-3xl lg:text-[2rem]" />

              <ol className="mt-10 flex flex-col gap-12 border-s border-border ps-7 sm:ps-9">
                {entries.map((entry, index) => (
                  <li key={`${entry.role}-${index}`} className="relative">
                    <span
                      className="absolute -start-[calc(1.75rem+5px)] top-2.5 size-2.5 rotate-45 bg-gold sm:-start-[calc(2.25rem+5px)]"
                      aria-hidden
                    />
                    <Reveal delay={index * 0.05}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={
                            locale === 'fa'
                              ? 'font-sans text-sm font-medium text-gold'
                              : 'font-serif text-sm tracking-[0.12em] text-gold'
                          }
                        >
                          {entry.period}
                        </span>
                        <span className="border border-gold/40 px-2.5 py-0.5 text-[10px] text-gold">
                          {content.common.placeholder}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold leading-[1.6] text-ivory sm:text-2xl">{entry.role}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {entry.organization} · {entry.location}
                      </p>
                      <p className="mt-4 max-w-2xl text-[15px] leading-8 text-muted-foreground">{entry.summary}</p>

                      <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        <div className="border-t border-border pt-4">
                          <h4 className="text-[13px] font-semibold text-ivory">{page.responsibilities}</h4>
                          <ul className="mt-3 flex flex-col gap-2">
                            {entry.responsibilities.map((item, itemIndex) => (
                              <li key={`${item}-${itemIndex}`} className="flex items-start gap-2.5 text-[13px] leading-7 text-muted-foreground">
                                <span className="mt-3 size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="border-t border-border pt-4">
                          <h4 className="text-[13px] font-semibold text-ivory">{page.achievements}</h4>
                          <ul className="mt-3 flex flex-col gap-2">
                            {entry.achievements.map((item, itemIndex) => (
                              <li key={`${item}-${itemIndex}`} className="flex items-start gap-2.5 text-[13px] leading-7 text-muted-foreground">
                                <span className="mt-3 size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-border bg-surface p-7 lg:sticky lg:top-28">
                <h2 className="text-lg font-semibold leading-[1.6] text-ivory">{page.extraTitle}</h2>
                <ul className="mt-5 flex flex-col gap-3.5 border-t border-border pt-5">
                  {extras.map((item, itemIndex) => (
                    <li key={`${item}-${itemIndex}`} className="flex items-start gap-3 text-sm leading-7 text-muted-foreground">
                      <span className="mt-3 size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/experience' },
          ],
          locale,
        )}
      />
    </>
  )
}
