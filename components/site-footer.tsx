import Image from 'next/image'
import Link from 'next/link'
import type { Content } from '@/content/types'
import { localePath, localizeDigits, type Locale } from '@/lib/i18n'
import { BRAND } from '@/lib/site'
import { goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'

interface SiteFooterProps {
  locale: Locale
  content: Content
}

export function SiteFooter({ locale, content }: SiteFooterProps) {
  const { profile, footer, nav, common, expertise } = content
  const year = localizeDigits(String(new Date().getFullYear()), locale)
  const quickLinks = expertise.items.slice(0, 6)

  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href={localePath(locale, '/')} className="group inline-flex flex-col items-start">
              <Image
                src={BRAND.emblem}
                alt=""
                width={600}
                height={600}
                sizes="160px"
                className="h-[148px] w-[148px] object-contain"
              />
              <span className="mt-4 flex flex-col">
                <span className="text-lg font-semibold leading-tight text-foreground">{profile.persianName}</span>
                <span className="mt-2 font-serif text-[11px] uppercase tracking-[0.24em] text-gold">
                  {profile.latinName}
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-lg leading-8 text-ivory/90">{footer.statement}</p>
            <div className="mt-7 flex flex-col gap-2 text-sm text-muted-foreground">
              <a
                href={profile.phoneHref}
                dir="ltr"
                className="w-fit transition-colors hover:text-gold"
              >
                {profile.phone}
              </a>
              <a
                href={`mailto:${profile.email}`}
                dir="ltr"
                className="w-fit transition-colors hover:text-gold"
              >
                {profile.email}
              </a>
            </div>
          </div>

          <nav aria-label={footer.pagesTitle} className="lg:col-span-3">
            <h2 className={cn(goldLabel(locale))}>{footer.pagesTitle}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1">
              {nav.all.map((item) => (
                <li key={item.path}>
                  <Link
                    href={localePath(locale, item.path)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localePath(locale, '/privacy')}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {common.privacy}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={footer.expertiseTitle} className="lg:col-span-3">
            <h2 className={cn(goldLabel(locale))}>{footer.expertiseTitle}</h2>
            <ul className="mt-6 flex flex-col gap-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`${localePath(locale, '/expertise')}#${item.id}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className={cn(goldLabel(locale))}>{footer.contactTitle}</h2>
            <ul className="mt-6 flex flex-col gap-3 text-sm">
              <li>
                <a href={profile.phoneHref} className="text-muted-foreground transition-colors hover:text-foreground">
                  {content.contact.channels[0].label}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {content.contact.channels[1].label}
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {content.contact.channels[2].label}
                </a>
              </li>
              <li>
                <a
                  href={profile.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {profile.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} — {common.copyright}
          </p>
          <a href="#top" className="w-fit transition-colors hover:text-gold">
            {common.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
