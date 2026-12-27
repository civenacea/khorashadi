import type { Metadata } from 'next'
import { ArrowUpRight, Info } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/contact-band'
import { Icon } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/schema'
import { buildMetadata } from '@/lib/site'
import { goldLabel, headingFont } from '@/lib/typography'
import { cn } from '@/lib/utils'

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
    path: '/achievements',
    title: content.meta.achievements.title,
    description: content.meta.achievements.description,
  })
}

export default async function AchievementsPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, groups, howto } = content.achievements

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

          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, index) => (
              <Reveal key={group.id} delay={(index % 3) * 0.06} className="bg-background">
                <article className="flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-12 items-center justify-center border border-gold/35 text-gold">
                      <Icon name={group.icon} className="size-5" />
                    </span>
                    <span className={cn('border border-dashed border-gold/40 px-2.5 py-1', goldLabel(locale))}>
                      {page.statusLabel}
                    </span>
                  </div>

                  <h2 className="mt-7 text-xl font-semibold leading-[1.6] text-ivory">{group.title}</h2>
                  <p className="mt-2.5 text-sm leading-7 text-ivory/75">{group.description}</p>
                  <p className="mt-6 border-t border-dashed border-border pt-5 text-[13px] leading-7 text-muted-foreground">
                    {group.placeholder}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-7 border border-border bg-surface p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className={cn(headingFont(locale), 'text-2xl leading-[1.5] text-ivory')}>{howto.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-muted-foreground">{howto.text}</p>
            </div>
            <a
              href={howto.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 border border-border px-7 text-sm font-medium text-foreground transition-colors duration-300 hover:border-gold/70 hover:text-gold"
            >
              <span>{howto.cta}</span>
              <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/achievements' },
          ],
          locale,
        )}
      />
    </>
  )
}
