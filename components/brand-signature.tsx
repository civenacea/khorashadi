import Image from 'next/image'
import type { Content } from '@/content/types'
import type { Locale } from '@/lib/i18n'
import { BRAND } from '@/lib/site'
import { goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

interface BrandSignatureProps {
  locale: Locale
  content: Content
}

/** Cinematic closing scene: the official emblem, both names, the motto and contact lines. */
export function BrandSignature({ locale, content }: BrandSignatureProps) {
  const { identity } = content.intro
  const { profile } = content
  const fa = locale === 'fa'
  const altLang = fa ? 'en' : 'fa'
  const altDir = fa ? 'ltr' : 'rtl'

  return (
    <section
      aria-labelledby="brand-signature"
      className="relative isolate overflow-hidden border-t border-border bg-background"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_35%,rgba(198,166,107,0.14),transparent_72%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="relative border border-gold/20 px-5 py-14 sm:px-10 lg:px-16 lg:py-20">
          <span className="absolute -top-[3px] -start-[3px] size-1.5 bg-gold" aria-hidden />
          <span className="absolute -bottom-[3px] -end-[3px] size-1.5 bg-gold" aria-hidden />

          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
              <div className="relative order-first mx-auto w-full max-w-[430px] lg:order-2">
                <Image
                  src={BRAND.emblem}
                  alt={identity.emblemAlt}
                  width={900}
                  height={900}
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 430px, 88vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="flex flex-col items-start lg:order-1">
                <p className={cn('flex items-center gap-3', goldLabel(locale))}>
                  <span className="h-px w-8 bg-gold" aria-hidden />
                  {identity.eyebrow}
                </p>

                <h2
                  id="brand-signature"
                  className={cn(
                    'mt-5 text-balance text-ivory',
                    fa
                      ? 'font-display text-[clamp(1.9rem,3.4vw,3rem)] font-extrabold leading-[1.5]'
                      : 'font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.05]',
                  )}
                >
                  {identity.name}
                </h2>
                <p
                  lang={altLang}
                  dir={altDir}
                  className={cn(
                    'mt-3 text-gold',
                    fa ? 'text-right font-serif text-lg italic sm:text-xl' : 'text-left font-display text-lg font-semibold sm:text-xl',
                  )}
                >
                  {identity.nameAlt}
                </p>

                <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                  <span>{identity.role.replace(/\|/g, '·')}</span>
                  <span className="hidden size-1 rotate-45 bg-gold/60 sm:block" aria-hidden />
                  <span
                    lang={altLang}
                    dir={altDir}
                    className={cn(
                      'text-ivory/75',
                      fa ? 'font-serif text-[13px] uppercase tracking-[0.16em]' : 'font-display text-[15px] font-medium',
                    )}
                  >
                    {identity.roleAlt.replace(/\|/g, '·')}
                  </span>
                </p>

                <blockquote className="mt-9 border-s border-gold/40 ps-5">
                  <p
                    className={cn(
                      'text-ivory',
                      fa
                        ? 'font-display text-xl font-bold leading-[1.8] sm:text-2xl'
                        : 'font-serif text-2xl leading-[1.3] sm:text-[1.8rem]',
                    )}
                  >
                    {fa ? `«${identity.tagline}»` : `“${identity.tagline}”`}
                  </p>
                  <p
                    lang={altLang}
                    dir={altDir}
                    className={cn(
                      'mt-2 text-muted-foreground',
                      fa
                        ? 'text-right font-serif text-[15px] italic leading-7'
                        : 'text-left text-[15px] leading-8',
                    )}
                  >
                    {identity.taglineAlt}
                  </p>
                </blockquote>

                <ul className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <li>
                    <a href={profile.phoneHref} dir="ltr" className="text-ivory/85 transition-colors hover:text-gold">
                      {profile.phone}
                    </a>
                  </li>
                  <li className="hidden h-3 w-px bg-border lg:block" aria-hidden />
                  <li>
                    <a
                      href={`mailto:${profile.email}`}
                      dir="ltr"
                      className="text-ivory/85 transition-colors hover:text-gold"
                    >
                      {profile.email}
                    </a>
                  </li>
                  <li className="hidden h-3 w-px bg-border lg:block" aria-hidden />
                  <li>
                    <a
                      href={profile.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="text-ivory/85 transition-colors hover:text-gold"
                    >
                      {profile.website}
                    </a>
                  </li>
                </ul>

                <div className="mt-10 flex w-full flex-wrap items-center gap-x-4 gap-y-2">
                  <span
                    dir="ltr"
                    className="font-serif text-2xl italic leading-none text-gold-light sm:text-[1.7rem]"
                  >
                    {profile.latinName}
                  </span>
                  <span
                    className="hidden h-px min-w-8 flex-1 bg-linear-to-r from-gold/45 to-transparent sm:block rtl:bg-linear-to-l"
                    aria-hidden
                  />
                  <span
                    dir="ltr"
                    className="font-serif text-[10px] uppercase tracking-[0.26em] text-muted-foreground"
                  >
                    {profile.brandSub}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
