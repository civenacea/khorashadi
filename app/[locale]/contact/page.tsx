import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ContactForm } from '@/components/contact-form'
import { Icon } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getContent } from '@/content'
import { isLocale, type Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/schema'
import { buildMetadata } from '@/lib/site'
import { headingFont } from '@/lib/typography'
import { cn } from '@/lib/utils'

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
    path: '/contact',
    title: content.meta.contact.title,
    description: content.meta.contact.description,
  })
}

const CHANNEL_ICONS: Record<string, string> = {
  phone: 'phone',
  email: 'mail',
  whatsapp: 'message-circle',
  website: 'globe',
}

export default async function ContactPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const content = getContent(locale)
  const { page, channels, socials, aside } = content.contact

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
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
          <Reveal className="lg:col-span-5">
            <h2 className={cn(headingFont(locale), 'text-2xl leading-[1.5] text-ivory')}>{aside.title}</h2>
            <p className="mt-4 text-[15px] leading-8 text-muted-foreground">{aside.text}</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {aside.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-7 text-ivory/80">
                  <span className="mt-3 size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            <ul className="mt-9 grid gap-px border border-border bg-border">
              {channels.map((channel) => {
                const external = channel.key === 'whatsapp' || channel.key === 'website'
                return (
                  <li key={channel.key} className="bg-background">
                    <a
                      href={channel.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-4 p-5 transition-colors duration-300 hover:bg-surface"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center border border-gold/35 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
                        <Icon name={CHANNEL_ICONS[channel.key]} className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] text-muted-foreground">
                          {channel.label} · {channel.hint}
                        </span>
                        <span
                          dir={channel.key === 'whatsapp' ? undefined : 'ltr'}
                          className="mt-1 block truncate text-[15px] text-ivory transition-colors duration-300 group-hover:text-gold"
                        >
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-gold/70 rtl:-scale-x-100" aria-hidden />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-10 border border-dashed border-border p-6">
              <h3 className="text-base font-semibold text-ivory">{socials.title}</h3>
              <p className="mt-2 text-xs leading-7 text-muted-foreground">{socials.note}</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {socials.items.map((item) => (
                  <li
                    key={item.id}
                    className="inline-flex items-center gap-2 border border-border px-3.5 py-2 text-xs text-muted-foreground"
                  >
                    <Icon name="link" className="size-3.5 text-gold/70" />
                    <span className="font-medium text-ivory/80">{item.label}</span>
                    <span className="hidden sm:inline">— {item.placeholder}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm content={content} />
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: content.common.home, path: '/' },
            { name: page.eyebrow, path: '/contact' },
          ],
          locale,
        )}
      />
    </>
  )
}
