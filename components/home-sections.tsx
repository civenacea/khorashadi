import { ArrowUpRight, Info } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { PHOTO_BASE } from '@/content/media'
import type { Content } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'
import { goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'
import { ArticleCard } from './article-card'
import { ButtonLink } from './button-link'
import { Icon } from './icons'
import { ParallaxImage } from './parallax-image'
import { ProjectCard } from './project-card'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const CONTAINER = 'mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12'

export function HomeAbout({ locale, content }: { locale: Locale; content: Content }) {
  const about = content.home.about
  const secondaryPortrait = content.gallery.photos.find((photo) => photo.id === 'portrait-downward')

  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-36">
      <div className={cn(CONTAINER, 'grid items-center gap-16 lg:grid-cols-12 lg:gap-10')}>
        <div className="lg:col-span-6">
          <SectionHeading locale={locale} eyebrow={about.eyebrow} label={about.label} title={about.title} />

          <Reveal delay={0.05}>
            <div className="mt-7 max-w-xl flex flex-col gap-5 text-base leading-8 text-muted-foreground sm:text-[17px] sm:leading-9">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {about.highlights.map((item) => (
                <li key={item.title} className="border-t border-border pt-4">
                  <span className="block size-1.5 rotate-45 bg-gold" aria-hidden />
                  <h3 className="mt-4 text-sm font-semibold text-ivory">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ul>

            <ButtonLink href={localePath(locale, '/about')} variant="link" className="mt-9">
              {about.cta}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[520px] lg:me-0 lg:ms-auto lg:max-w-none">
            <div
              className="absolute -end-4 -bottom-4 hidden h-[86%] w-[84%] border border-gold/25 sm:block"
              aria-hidden
            />
            <ParallaxImage
              src={PHOTO_BASE.facade.src}
              alt={about.imageAlt}
              sizes="(min-width: 1024px) 44vw, 92vw"
              strength={5}
              className="aspect-[4/5] bg-surface"
            >
              <div
                className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent"
                aria-hidden
              />
            </ParallaxImage>

            {secondaryPortrait && (
              <div className="absolute -bottom-12 -start-2 hidden w-40 overflow-hidden border-4 border-background bg-surface sm:block lg:w-48">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={PHOTO_BASE.downward.src}
                    alt={secondaryPortrait.alt}
                    fill
                    sizes="200px"
                    className="object-cover object-center grayscale"
                  />
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function HomeExpertise({ locale, content }: { locale: Locale; content: Content }) {
  const section = content.home.expertise

  return (
    <section className="relative border-t border-border bg-surface py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-fine opacity-80" aria-hidden />
      <div className={cn(CONTAINER, 'relative')}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            locale={locale}
            eyebrow={section.eyebrow}
            label={section.label}
            title={section.title}
            lead={section.lead}
          />
          <ButtonLink href={localePath(locale, '/expertise')} variant="outline" className="shrink-0">
            {section.cta}
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {content.expertise.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className="bg-surface">
              <Link
                href={`${localePath(locale, '/expertise')}#${item.id}`}
                className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface-2"
              >
                <span className="flex size-11 items-center justify-center border border-gold/35 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold/10">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-7 text-lg font-semibold leading-[1.6] text-ivory">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.short}</p>
                <span className="mt-auto flex justify-end pt-6 text-gold/60 transition-colors duration-500 group-hover:text-gold">
                  <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeProjects({ locale, content }: { locale: Locale; content: Content }) {
  const section = content.home.projects
  const [first, second, third] = content.projects.items
  const categoryLabel = (id: string) =>
    content.projects.page.categories.find((category) => category.id === id)?.label ?? id

  if (!first || !second || !third) return null

  return (
    <section className="py-24 lg:py-32">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            locale={locale}
            eyebrow={section.eyebrow}
            label={section.label}
            title={section.title}
            lead={section.lead}
          />
          <ButtonLink href={localePath(locale, '/projects')} variant="outline" className="shrink-0">
            {section.cta}
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ProjectCard
              locale={locale}
              project={first}
              categoryLabel={categoryLabel(first.category)}
              viewLabel={content.common.viewProject}
              className="h-[380px] sm:h-[480px] lg:h-[604px]"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={0.08}>
              <ProjectCard
                locale={locale}
                project={second}
                categoryLabel={categoryLabel(second.category)}
                viewLabel={content.common.viewProject}
                className="h-[300px] lg:h-[292px]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
            <Reveal delay={0.16}>
              <ProjectCard
                locale={locale}
                project={third}
                categoryLabel={categoryLabel(third.category)}
                viewLabel={content.common.viewProject}
                className="h-[300px] lg:h-[292px]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-ash">
          <Info className="mt-1 size-3.5 shrink-0" aria-hidden />
          <span>{section.note}</span>
        </p>
      </div>
    </section>
  )
}

const GALLERY_PREVIEW_IDS = ['portrait-facade', 'portrait-arches', 'portrait-glasses', 'portrait-autumn']

export function HomeGallery({ locale, content }: { locale: Locale; content: Content }) {
  const section = content.home.gallery
  const photos = GALLERY_PREVIEW_IDS.map((id) => content.gallery.photos.find((photo) => photo.id === id)).filter(
    (photo): photo is NonNullable<typeof photo> => Boolean(photo),
  )

  return (
    <section className="relative border-t border-border bg-surface py-24 lg:py-32">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            locale={locale}
            eyebrow={section.eyebrow}
            label={section.label}
            title={section.title}
            lead={section.lead}
          />
          <ButtonLink href={localePath(locale, '/gallery')} variant="outline" className="shrink-0">
            {section.cta}
          </ButtonLink>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {photos.map((photo, index) => (
            <Reveal key={photo.id} delay={index * 0.07} className={index % 2 === 1 ? 'lg:mt-12' : undefined}>
              <figure>
                <Link
                  href={localePath(locale, '/gallery')}
                  className="group relative block aspect-[3/4] overflow-hidden bg-background"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, 50vw"
                    className="object-cover object-center grayscale-[35%] transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <span
                    className="absolute inset-0 bg-linear-to-t from-background/85 via-background/10 to-transparent"
                    aria-hidden
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className={cn('block', goldLabel(locale))}>{photo.tag}</span>
                    <span className="mt-1.5 block text-sm font-medium text-ivory">{photo.caption}</span>
                  </figcaption>
                </Link>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeJournal({ locale, content }: { locale: Locale; content: Content }) {
  const section = content.home.journal

  return (
    <section className="py-24 lg:py-32">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            locale={locale}
            eyebrow={section.eyebrow}
            label={section.label}
            title={section.title}
            lead={section.lead}
          />
          <ButtonLink href={localePath(locale, '/journal')} variant="outline" className="shrink-0">
            {section.cta}
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-7">
          {content.journal.items.slice(0, 3).map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.08}>
              <ArticleCard locale={locale} article={article} readMore={content.common.readMore} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
