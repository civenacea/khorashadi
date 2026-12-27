import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/content/types'
import { formatDate, localePath, type Locale } from '@/lib/i18n'
import { goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'

interface ArticleCardProps {
  locale: Locale
  article: Article
  readMore: string
  className?: string
}

export function ArticleCard({ locale, article, readMore, className }: ArticleCardProps) {
  const href = localePath(locale, `/journal/${article.slug}`)

  return (
    <article className={cn('group flex h-full flex-col', className)}>
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-[4/3] overflow-hidden bg-surface"
      >
        <Image
          src={article.cover.src}
          alt={article.cover.alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <span
          className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent"
          aria-hidden
        />
        <span
          className={cn(
            'absolute start-4 top-4 bg-background/80 px-3 py-1.5 backdrop-blur-sm',
            goldLabel(locale),
          )}
        >
          {article.category}
        </span>
      </Link>

      <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
        <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
        <span className="size-1 rotate-45 bg-gold" aria-hidden />
        <span>{article.readingTime}</span>
      </div>

      <h3 className="mt-3.5 text-[1.3rem] font-semibold leading-[1.6] text-ivory">
        <Link href={href} className="transition-colors duration-300 hover:text-gold">
          {article.title}
        </Link>
      </h3>

      <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>

      <Link
        href={href}
        className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-medium text-gold transition-colors hover:text-ivory"
      >
        {readMore}
        <ArrowRight className="btn-arrow size-4" aria-hidden />
      </Link>
    </article>
  )
}
