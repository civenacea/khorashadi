import type { Metadata } from 'next'
import { Info } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/contact-band'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { ProjectGrid } from '@/components/project-grid'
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
    path: '/projects',
    title: content.meta.projects.title,
    description: content.meta.projects.description,
  })
}

export default async function ProjectsPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, items } = content.projects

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

          <div className="mt-12">
            <ProjectGrid
              locale={locale}
              projects={items}
              categories={page.categories}
              filterLabel={page.filterLabel}
              viewLabel={content.common.viewProject}
            />
          </div>
        </div>
      </section>

      <ContactBand locale={locale} content={content} />

      <JsonLd
        data={collectionPageJsonLd(locale, '/projects', {
          name: page.title,
          description: page.lead,
          items: items.map((project) => ({ name: project.title, path: `/projects/${project.slug}` })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/projects' },
          ],
          locale,
        )}
      />
    </>
  )
}
