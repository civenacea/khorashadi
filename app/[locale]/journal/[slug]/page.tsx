import type { Metadata } from 'next'
import { ArrowUpRight, Info } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/article-card'
import { ButtonLink } from '@/components/button-link'
import { JsonLd } from '@/components/json-ld'
import { Breadcrumbs } from '@/components/page-hero'
import { PHOTO_BASE } from '@/content/media'
import { getContent } from '@/content'
import { fa } from '@/content/fa'
import { formatDate, isLocale, localePath, localizeDigits, locales, type Locale } from '@/lib/i18n'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/schema'
import { buildMetadata, pageUrl } from '@/lib/site'
import { goldLabel, headingFont } from '@/lib/typography'
import { cn } from '@/lib/utils'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => fa.journal.items.map((article) => ({ locale, slug: article.slug })))
}

async function resolve(params: PageProps['params']) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const content = getContent(locale)
  const article = content.journal.items.find((item) => item.slug === slug)
  if (!article) notFound()

  return { locale, content, article }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, content, article } = await resolve(params)

  return buildMetadata({
    locale,
    path: `/journal/${article.slug}`,
    title: `${article.title} | ${content.meta.siteName}`,
    description: article.excerpt,
    image: {
      src: article.cover.src,
      alt: article.cover.alt,
      width: article.cover.width,
      height: article.cover.height,
    },
    type: 'article',
    publishedTime: article.date,
    modifiedTime: article.date,
  })
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, content, article } = await resolve(params)
  const { detail, page } = content.journal

  const related = content.journal.items.filter((item) => item.slug !== article.slug).slice(0, 3)
  const url = pageUrl(locale, `/journal/${article.slug}`)

  const shareLinks = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${article.title} — ${url}`)}` },
    {
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    { label: 'Email', href: `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(url)}` },
  ]

  return (
    <article>
      <header className="relative overflow-hidden border-b border-border pt-32 pb-12 lg:pt-40 lg:pb-14">
        <div
          className="pointer-events-none absolute inset-0 bg-blueprint opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: content.common.home, path: '/' },
              { name: page.eyebrow, path: '/journal' },
              { name: article.title },
            ]}
          />

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className={goldLabel(locale)}>{article.category}</span>
            <span className="size-1 rotate-45 bg-gold" aria-hidden />
            <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
            <span className="size-1 rotate-45 bg-gold" aria-hidden />
            <span>{article.readingTime}</span>
          </div>

          <h1
            className={cn(
              headingFont(locale),
              'mt-5 max-w-4xl text-[2rem] leading-[1.4] text-ivory sm:text-4xl lg:text-[3.1rem]',
              locale === 'en' && 'leading-[1.1] sm:leading-[1.1] lg:leading-[1.1]',
            )}
          >
            {article.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
            {article.excerpt}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-surface lg:aspect-[21/9]">
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            fill
            priority
            sizes="(min-width: 1440px) 1344px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <aside className="lg:w-64 lg:shrink-0">
            <div className="border border-border bg-surface p-6 lg:sticky lg:top-28">
              <h2 className={goldLabel(locale)}>{detail.toc}</h2>
              <ol className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                {article.blocks.map((block, index) => (
                  <li key={block.id} className="flex gap-3 text-[13px] leading-7">
                    <span className="font-serif text-gold/70">{localizeDigits(String(index + 1), locale)}</span>
                    <a href={`#${block.id}`} className="text-muted-foreground transition-colors hover:text-ivory">
                      {block.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="max-w-3xl flex flex-col gap-12">
              {article.blocks.map((block) => (
                <section key={block.id} id={block.id} className="scroll-mt-28">
                  <h2 className="text-xl font-semibold leading-[1.6] text-ivory sm:text-2xl">{block.heading}</h2>
                  <div className="mt-4 flex flex-col gap-4 text-[15px] leading-9 text-muted-foreground sm:text-base">
                    {block.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                    ))}
                  </div>
                  {block.bullets && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {block.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-[15px] leading-8 text-ivory/85">
                          <span className="mt-3.5 size-1 shrink-0 rotate-45 bg-gold" aria-hidden />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <p className="mt-12 flex max-w-3xl items-start gap-3 border border-gold/30 bg-gold/[0.04] p-5 text-sm leading-8 text-ivory/85">
              <Info className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>{detail.sampleNote}</span>
            </p>

            <div className="mt-10 flex max-w-3xl flex-wrap items-center gap-2.5 border-t border-border pt-8">
              <span className={cn('me-2', goldLabel(locale))}>{detail.share}</span>
              {shareLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-12 flex max-w-3xl flex-col gap-6 border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="relative size-20 shrink-0 overflow-hidden bg-background">
                <Image
                  src={PHOTO_BASE.profile.src}
                  alt={content.hero.portrait.alt}
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </div>
              <div>
                <span className={goldLabel(locale)}>{detail.authorLabel}</span>
                <p className="mt-1 text-lg font-semibold text-ivory">{content.profile.name}</p>
                <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{detail.authorBio}</p>
              </div>
              <ButtonLink
                href={localePath(locale, '/contact')}
                variant="outline"
                className="shrink-0 sm:ms-auto"
                arrow={false}
              >
                {content.contact.page.title}
              </ButtonLink>
            </div>

            <Link
              href={localePath(locale, '/journal')}
              className="group mt-10 inline-flex w-fit items-center gap-2 text-sm text-gold transition-colors hover:text-ivory"
            >
              <ArrowUpRight className="size-4 -rotate-90 rtl:-scale-x-100 rtl:rotate-90" aria-hidden />
              {detail.back}
            </Link>
          </div>
        </div>
      </div>

      <section className="border-t border-border py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className={cn(headingFont(locale), 'text-2xl leading-[1.5] text-ivory sm:text-3xl')}>
            {detail.related}
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-7">
            {related.map((item) => (
              <ArticleCard key={item.slug} locale={locale} article={item} readMore={content.common.readMore} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={articleJsonLd(locale, {
          slug: article.slug,
          title: article.title,
          excerpt: article.excerpt,
          date: article.date,
          category: article.category,
          cover: article.cover,
          authorName: content.profile.name,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/journal' },
            { name: article.title, path: `/journal/${article.slug}` },
          ],
          locale,
        )}
      />
    </article>
  )
}
