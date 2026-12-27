import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/contact-band'
import { Icon } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/schema'
import { buildMetadata } from '@/lib/site'
import { goldLabel } from '@/lib/typography'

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
    path: '/expertise',
    title: content.meta.expertise.title,
    description: content.meta.expertise.description,
  })
}

export default async function ExpertisePage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, items, engagement } = content.expertise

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
          <Reveal className="max-w-3xl border-s-2 border-gold/60 ps-6">
            <p className="text-base leading-9 text-muted-foreground sm:text-[17px]">{page.intro}</p>
          </Reveal>

          <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={(index % 2) * 0.06} className="bg-background">
                <article id={item.id} className="flex h-full scroll-mt-28 flex-col p-7 sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-12 items-center justify-center border border-gold/35 text-gold">
                      <Icon name={item.icon} className="size-5" />
                    </span>
                    <span className="h-px w-16 bg-gold/40" aria-hidden />
                  </div>

                  <h2 className="mt-7 text-2xl font-semibold leading-[1.5] text-ivory">{item.title}</h2>
                  <p className="mt-3 text-[15px] leading-8 text-ivory/80">{item.short}</p>
                  <p className="mt-4 text-sm leading-8 text-muted-foreground">{item.description}</p>

                  <div className="mt-8 border-t border-border pt-6">
                    <h3 className={goldLabel(locale)}>{page.deliverablesTitle}</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {item.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-3 text-sm leading-7 text-muted-foreground">
                          <span className="mt-3 size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading locale={locale} eyebrow={engagement.eyebrow} label={engagement.label} title={engagement.title} />

          <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-3">
            {engagement.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="bg-surface">
                <div className="flex h-full flex-col p-8">
                  <span className="block size-1.5 rotate-45 bg-gold" aria-hidden />
                  <h3 className="mt-6 text-xl font-semibold leading-[1.6] text-ivory">{item.title}</h3>
                  <p className="mt-3 text-sm leading-8 text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/expertise' },
          ],
          locale,
        )}
      />
    </>
  )
}
