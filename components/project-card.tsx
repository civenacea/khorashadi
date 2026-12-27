import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'
import { goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  locale: Locale
  project: Project
  categoryLabel: string
  viewLabel: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function ProjectCard({
  locale,
  project,
  categoryLabel,
  viewLabel,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
}: ProjectCardProps) {
  // Demo projects carry bracketed placeholders such as "[Year]" until real data is supplied.
  const hasYear = Boolean(project.year) && !/[[\]]/.test(project.year)

  return (
    <article className={cn('group relative overflow-hidden bg-surface', className)}>
      <Link href={localePath(locale, `/projects/${project.slug}`)} className="relative block h-full w-full">
        <span className="sr-only">{`${project.title} — ${viewLabel}`}</span>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <span
          className="absolute inset-0 bg-linear-to-t from-background via-background/25 to-transparent opacity-95"
          aria-hidden
        />
        <span
          className="absolute end-5 top-5 flex size-10 translate-y-1 items-center justify-center border border-ivory/25 bg-background/40 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          aria-hidden
        >
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </span>
        <span className="absolute inset-x-0 bottom-0 block p-6 sm:p-7">
          <span className="flex items-center gap-3">
            <span className={goldLabel(locale)}>{categoryLabel}</span>
            {hasYear && (
              <>
                <span className="h-px w-6 bg-gold/60" aria-hidden />
                <span className="text-[11px] text-muted-foreground">{project.year}</span>
              </>
            )}
          </span>
          <span className="mt-3 block text-xl font-semibold leading-[1.5] text-ivory transition-colors duration-500 group-hover:text-gold sm:text-[1.55rem]">
            {project.title}
          </span>
          <span className="mt-2 line-clamp-1 block text-sm text-muted-foreground">{project.excerpt}</span>
        </span>
      </Link>
    </article>
  )
}
