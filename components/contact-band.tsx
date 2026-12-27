import { ARCH_BASE } from '@/content/media'
import type { Content } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'
import { eyebrowTracking, headingFont, sameScript } from '@/lib/typography'
import { cn } from '@/lib/utils'
import { ButtonLink } from './button-link'
import { ParallaxImage } from './parallax-image'
import { Reveal } from './reveal'

interface ContactBandProps {
  locale: Locale
  content: Content
  title?: string
  lead?: string
}

export function ContactBand({ locale, content, title, lead }: ContactBandProps) {
  const { home, profile } = content

  return (
    <section className="relative isolate overflow-hidden border-t border-border py-24 lg:py-32">
      <ParallaxImage
        src={ARCH_BASE.hero.src}
        alt=""
        sizes="100vw"
        strength={6}
        className="absolute inset-0 -z-10"
        imageClassName="opacity-30"
      >
        <div
          className="absolute inset-0 bg-linear-to-b from-background via-background/80 to-background"
          aria-hidden
        />
      </ParallaxImage>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-px w-10 bg-gold" aria-hidden />
            <span className={cn('font-serif text-[11px] font-medium text-gold', eyebrowTracking(locale))}>
              {home.contact.label}
            </span>
            {!sameScript(home.contact.label, home.contact.eyebrow) && (
              <span className="text-[13px] text-muted-foreground">{home.contact.eyebrow}</span>
            )}
          </div>

          <h2
            className={cn(
              headingFont(locale),
              'mt-6 text-[1.9rem] leading-[1.45] text-ivory sm:text-4xl lg:text-[3rem]',
              locale === 'en' && 'leading-[1.1] lg:leading-[1.1]',
            )}
          >
            {title ?? home.contact.title}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">{lead ?? home.contact.lead}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={localePath(locale, '/contact')}>{home.contact.cta}</ButtonLink>
            <a
              href={profile.phoneHref}
              dir="ltr"
              className="text-sm text-ivory/85 transition-colors hover:text-gold"
            >
              {profile.phone}
            </a>
            <a
              href={`mailto:${profile.email}`}
              dir="ltr"
              className="text-sm text-ivory/85 transition-colors hover:text-gold"
            >
              {profile.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
