import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { ARCH_BASE } from '@/content/media'
import { localePath, type Locale } from '@/lib/i18n'
import { eyebrowTracking, headingFont, sameScript } from '@/lib/typography'
import { cn } from '@/lib/utils'

export interface Crumb {
  name: string
  path?: string
}

export function Breadcrumbs({ locale, items }: { locale: Locale; items: Crumb[] }) {
  return (
    <nav aria-label={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}>
      <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {items.map((item, index) => (
          <li key={`${item.name}-${index}`} className="flex items-center gap-2">
            {index > 0 && <ChevronRight className="size-3 shrink-0 text-ash rtl:rotate-180" aria-hidden />}
            {item.path ? (
              <Link href={localePath(locale, item.path)} className="transition-colors hover:text-gold">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground/85">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

interface PageHeroProps {
  locale: Locale
  label: string
  eyebrow?: string
  title: string
  lead?: string
  crumbs: Crumb[]
  children?: ReactNode
}

export function PageHero({ locale, label, eyebrow, title, lead, crumbs, children }: PageHeroProps) {
  const showEyebrow = Boolean(eyebrow) && !sameScript(label, eyebrow!)
  const rise = (ms: number) => ({ '--hero-delay': `${ms}ms` }) as CSSProperties

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Architectural texture fading in from the outer edge gives every inner page the same set-piece */}
      <div
        className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-[58%] md:block"
        aria-hidden
      >
        <Image
          src={ARCH_BASE.detail.src}
          alt=""
          fill
          priority
          sizes="60vw"
          className="object-cover object-center opacity-45 grayscale-[35%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/75 to-background/30 rtl:bg-linear-to-l" />
        <div
          className="absolute inset-0 bg-blueprint opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-blueprint opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)] md:hidden"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs locale={locale} items={crumbs} />
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span
            className="animate-rule-draw h-px w-10 origin-left bg-gold rtl:origin-right"
            style={rise(60)}
            aria-hidden
          />
          <span className={cn('font-serif text-[11px] font-medium text-gold', eyebrowTracking(locale))}>{label}</span>
          {showEyebrow && <span className="text-[13px] text-muted-foreground">{eyebrow}</span>}
        </div>
        <h1
          className={cn(
            headingFont(locale),
            'animate-hero-rise mt-5 max-w-4xl text-[2.1rem] leading-[1.4] text-ivory sm:text-5xl lg:text-[3.4rem]',
            locale === 'en' && 'uppercase leading-[1.04] sm:leading-[1.04] lg:leading-[1.04]',
          )}
          style={rise(120)}
        >
          {title}
        </h1>
        {lead && (
          <p
            className="animate-hero-rise mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
            style={rise(220)}
          >
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
