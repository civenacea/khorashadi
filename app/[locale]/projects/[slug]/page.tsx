import type { Metadata } from 'next'
import { ArrowUpRight, Info } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/contact-band'
import { JsonLd } from '@/components/json-ld'
import { Breadcrumbs } from '@/components/page-hero'
import { getContent } from '@/content'
import { fa } from '@/content/fa'
import { isLocale, localePath, locales, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd, creativeWorkJsonLd } from '@/lib/schema'
import { buildMetadata } from '@/lib/site'
import { goldLabel, headingFont } from '@/lib/typography'
import { cn } from '@/lib/utils'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => fa.projects.items.map((project) => ({ locale, slug: project.slug })))
}

async function resolve(params: PageProps['params']) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const content = getContent(locale)
  const project = content.projects.items.find((item) => item.slug === slug)
  if (!project) notFound()

  return { locale, content, project }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, content, project } = await resolve(params)

  return buildMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: `${project.title} | ${content.meta.siteName}`,
    description: project.excerpt,
    image: {
      src: project.cover.src,
      alt: project.cover.alt,
      width: project.cover.width,
      height: project.cover.height,
    },
  })
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale, content, project } = await resolve(params)
  const { page, detail, items } = content.projects

  const categoryLabel = page.categories.find((category) => category.id === project.category)?.label ?? project.category
  const index = items.findIndex((item) => item.slug === project.slug)
  const next = items[(index + 1) % items.length]
  const nextCategory = page.categories.find((category) => category.id === next.category)?.label ?? next.category

  const meta = [
    { label: detail.location, value: project.location },
    { label: detail.year, value: project.year },
    { label: detail.type, value: categoryLabel },
    { label: detail.role, value: project.role },
  ]

  return (
    <>
      <section className="relative overflow-hidden border-b border-border pt-32 pb-14 lg:pt-40 lg:pb-16">
        <div
          className="pointer-events-none absolute inset-0 bg-blueprint opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: content.common.home, path: '/' },
              { name: page.eyebrow, path: '/projects' },
              { name: project.title },
            ]}
          />

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="h-px w-10 bg-gold" aria-hidden />
            <span className={goldLabel(locale)}>{categoryLabel}</span>
            <span className="border border-gold/40 px-2.5 py-0.5 text-[10px] text-gold">{content.common.demo}</span>
          </div>

          <h1
            className={cn(
              headingFont(locale),
              'mt-5 max-w-4xl text-[2rem] leading-[1.4] text-ivory sm:text-5xl lg:text-[3.4rem]',
              locale === 'en' && 'leading-[1.08] sm:leading-[1.08] lg:leading-[1.08]',
            )}
          >
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
            {project.excerpt}
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:aspect-[16/8]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="(min-width: 1440px) 1344px, 100vw"
              className="object-cover object-center"
            />
          </div>

          <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label} className="bg-background p-5">
                <dt className={goldLabel(locale)}>{item.label}</dt>
                <dd className="mt-2.5 text-sm leading-7 text-ivory/90">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
          <div className="lg:col-span-7">
            <h2 className={cn(headingFont(locale), 'text-2xl leading-[1.5] text-ivory sm:text-3xl')}>
              {detail.overview}
            </h2>
            <div className="mt-6 flex flex-col gap-5 text-base leading-9 text-muted-foreground">
              {project.description.map((paragraph) => (
                <p key={paragraph.slice(0, 36)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-border bg-surface p-7">
              <h2 className={goldLabel(locale)}>{detail.specs}</h2>
              <dl className="mt-4 divide-y divide-border">
                {project.specs.map((spec) => (
                  <div key={spec.label} className="flex items-start justify-between gap-6 py-3.5 text-sm">
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="text-end text-ivory/90">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className={cn(headingFont(locale), 'text-2xl leading-[1.5] text-ivory sm:text-3xl')}>
            {detail.gallery}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {project.gallery.map((image) => (
              <figure key={image.src} className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                />
              </figure>
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-ash">
            <Info className="mt-1 size-3.5 shrink-0" aria-hidden />
            <span>{detail.sampleNote}</span>
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link href={localePath(locale, `/projects/${next.slug}`)} className="group block py-14 lg:py-20">
            <span className={goldLabel(locale)}>{detail.next}</span>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2
                  className={cn(
                    headingFont(locale),
                    'text-2xl leading-[1.45] text-ivory transition-colors duration-300 group-hover:text-gold sm:text-4xl lg:text-[2.8rem]',
                    locale === 'en' && 'leading-[1.1] lg:leading-[1.1]',
                  )}
                >
                  {next.title}
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">{nextCategory}</p>
              </div>
              <span className="flex size-14 shrink-0 items-center justify-center border border-gold/40 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-primary-foreground">
                <ArrowUpRight className="size-5 rtl:-scale-x-100" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={creativeWorkJsonLd(locale, {
          slug: project.slug,
          title: project.title,
          excerpt: project.excerpt,
          category: categoryLabel,
          role: project.role,
          cover: project.cover,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/projects' },
            { name: project.title, path: `/projects/${project.slug}` },
          ],
          locale,
        )}
      />
    </>
  )
}
