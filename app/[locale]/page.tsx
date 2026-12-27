import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BrandSignature } from '@/components/brand-signature'
import { CinematicIntro } from '@/components/cinematic-intro'
import { ContactBand } from '@/components/contact-band'
import { HomeAbout, HomeExpertise, HomeGallery, HomeJournal, HomeProjects } from '@/components/home-sections'
import { JsonLd } from '@/components/json-ld'
import { Marquee } from '@/components/marquee'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
import { personJsonLd, profilePageJsonLd, websiteJsonLd } from '@/lib/schema'
import { NAME_VARIANTS, buildMetadata } from '@/lib/site'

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
    path: '/',
    title: content.meta.home.title,
    description: content.meta.home.description,
  })
}

export default async function HomePage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { profile, hero, marquee } = content

  return (
    <div id="top">
      <CinematicIntro locale={locale} content={content} />
      <Marquee items={marquee.items} label={marquee.label} />
      <HomeAbout locale={locale} content={content} />
      <HomeExpertise locale={locale} content={content} />
      <HomeProjects locale={locale} content={content} />
      <HomeGallery locale={locale} content={content} />
      <HomeJournal locale={locale} content={content} />
      <ContactBand locale={locale} content={content} />
      <BrandSignature locale={locale} content={content} />

      <JsonLd
        data={personJsonLd(locale, {
          name: locale === 'fa' ? profile.persianName : profile.latinName,
          alternateName: NAME_VARIANTS[locale],
          jobTitle: profile.role,
          description: hero.lead,
          knowsAbout: marquee.items,
        })}
      />
      <JsonLd data={websiteJsonLd(locale, content.meta.siteName, content.meta.home.description)} />
      <JsonLd data={profilePageJsonLd(locale, content.meta.home.title, '/')} />
    </div>
  )
}
