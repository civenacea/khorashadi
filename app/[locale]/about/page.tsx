import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ARCH_BASE, PHOTO_BASE } from '@/content/media'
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
    path: '/about',
    title: content.meta.about.title,
    description: content.meta.about.description,
  })
}

export default async function AboutPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const about = content.about

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={about.page.eyebrow}
        label={about.page.label}
        title={about.page.title}
        lead={about.page.lead}
        crumbs={[
          { name: content.common.home, path: '/' },
          { name: about.page.eyebrow },
        ]}
      />

      {/* Biography */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className={goldLabel(about.secondaryIntro.lang)}>{about.secondaryIntro.label}</span>
              <div className="mt-6 flex flex-col gap-6 text-base leading-8 text-muted-foreground sm:text-[17px] sm:leading-9">
                {about.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                ))}
              </div>

              <blockquote
                dir={about.secondaryIntro.dir}
                lang={about.secondaryIntro.lang}
                className="mt-10 border-s-2 border-gold/60 bg-surface p-6 font-serif text-lg italic leading-9 text-ivory/90 sm:p-8 sm:text-xl sm:leading-10"
              >
                {about.secondaryIntro.text}
              </blockquote>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative mx-auto max-w-[460px] lg:me-0 lg:ms-auto lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={PHOTO_BASE.downward.src}
                  alt={about.portraitAlt}
                  fill
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent"
                  aria-hidden
                />
              </div>
              <div className="relative mt-5 aspect-[3/2] overflow-hidden bg-surface">
                <Image
                  src={ARCH_BASE.detail.src}
                  alt={about.detailAlt}
                  fill
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute -start-4 -top-4 -z-10 h-full w-full border border-gold/25" aria-hidden />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="border-t border-border bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading locale={locale} eyebrow={about.focus.eyebrow} label={about.focus.label} title={about.focus.title} />

          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {about.focus.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="border-t border-border pt-6">
                <span className="block size-1.5 rotate-45 bg-gold" aria-hidden />
                <h3 className="mt-5 text-xl font-semibold leading-[1.6] text-ivory">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-8 text-muted-foreground">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading locale={locale} eyebrow={about.process.eyebrow} label={about.process.label} title={about.process.title} />

          <ol className="mt-14 grid gap-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {about.process.items.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.06}>
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center border border-gold/50 font-serif text-sm text-gold">
                      {locale === 'fa'
                        ? ['۱', '۲', '۳', '۴', '۵'][index]
                        : `0${index + 1}`}
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden />
                  </div>
                  <h3 className="mt-5 text-base font-semibold leading-[1.7] text-ivory">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-muted-foreground">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Verified credentials placeholder */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border border-dashed border-gold/35 bg-surface p-7 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h2 className={cn(headingFont(locale), 'text-2xl leading-[1.5] text-ivory')}>{about.credentials.title}</h2>
              <span className="inline-flex items-center gap-2 border border-gold/40 px-3 py-1.5 text-[11px] text-gold">
                <Icon name="badge-check" className="size-3.5" />
                {content.common.placeholder}
              </span>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-muted-foreground">{about.credentials.note}</p>
            <ul className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-3">
              {about.credentials.items.map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-center gap-3 bg-background px-5 py-4 text-sm text-muted-foreground"
                >
                  <span className="size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: about.page.eyebrow, path: '/about' },
          ],
          locale,
        )}
      />
    </>
  )
}
