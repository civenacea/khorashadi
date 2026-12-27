'use client'

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Globe, Mail, Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Content } from '@/content/types'
import { alternatePath, localePath, type Locale } from '@/lib/i18n'
import { EASE_OUT } from '@/lib/typography'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

interface SiteHeaderProps {
  locale: Locale
  content: Content
}

export function SiteHeader({ locale, content }: SiteHeaderProps) {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 })
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = () => {
    setOpen(false)
    menuButtonRef.current?.focus()
  }

  const { profile, common, nav } = content
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  const targetLocale: Locale = locale === 'fa' ? 'en' : 'fa'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return

      const container = document.getElementById('site-menu')
      const focusable = container?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!container || !focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const isActive = (itemPath: string) =>
    itemPath === '/' ? path === '/' : path === itemPath || path.startsWith(`${itemPath}/`)

  const contactLabel = nav.primary[nav.primary.length - 1].label

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled || open
            ? 'border-b border-border bg-background/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Logo
            href={localePath(locale, '/')}
            name={profile.name}
            sub={profile.brandSub}
            priority
          />

          <nav aria-label={common.mainNav} className="hidden items-center gap-6 lg:flex xl:gap-8">
            {nav.primary.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  href={localePath(locale, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group relative py-2 text-[13.5px] transition-colors duration-300',
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px bg-gold transition-transform duration-300 ltr:origin-left rtl:origin-right',
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                    aria-hidden
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={alternatePath(targetLocale, pathname)}
              hrefLang={targetLocale}
              aria-label={common.languageSwitch}
              className="inline-flex h-9 items-center gap-1.5 border border-border px-3 text-xs font-medium tracking-[0.08em] text-muted-foreground transition-colors duration-300 hover:border-gold/60 hover:text-gold"
            >
              <Globe className="size-3.5" aria-hidden />
              {common.languageTarget}
            </Link>

            <Link
              href={localePath(locale, '/contact')}
              className="hidden h-9 items-center gap-2 bg-primary px-5 text-[13px] font-semibold text-primary-foreground transition-colors duration-300 hover:bg-primary/85 xl:inline-flex"
            >
              {contactLabel}
              <ArrowUpRight className="size-3.5 rtl:-scale-x-100" aria-hidden />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={common.openMenu}
              aria-expanded={open}
              aria-controls="site-menu"
              className="inline-flex size-10 items-center justify-center border border-border text-foreground transition-colors duration-300 hover:border-gold/60 hover:text-gold"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* Reading progress: a single hairline along the header's lower edge */}
        <motion.span
          style={reduce ? undefined : { scaleX: progress }}
          className={cn(
            'absolute inset-x-0 bottom-0 h-px origin-left bg-gold/80 transition-opacity duration-500 rtl:origin-right',
            scrolled && !open ? 'opacity-100' : 'opacity-0',
          )}
          aria-hidden
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={common.mainNav}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-[70] flex flex-col bg-background"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-blueprint opacity-40 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_72%)]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(198,166,107,0.12),transparent_60%)]"
              aria-hidden
            />

            <div className="relative flex h-[76px] shrink-0 items-center justify-between border-b border-border px-5 sm:px-8 lg:px-12">
              <Logo href={localePath(locale, '/')} name={profile.name} sub={profile.brandSub} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label={common.closeMenu}
                autoFocus
                className="inline-flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:border-gold/60 hover:text-gold"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 overflow-y-auto">
              <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
                <nav aria-label={common.mainNav} className="lg:col-span-7">
                  <ul className="divide-y divide-border/60">
                    {nav.all.map((item, index) => {
                      const active = isActive(item.path)
                      return (
                        <motion.li
                          key={item.path}
                          initial={reduce ? false : { opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 + index * 0.035, duration: 0.45, ease: EASE_OUT }}
                        >
                          <Link
                            href={localePath(locale, item.path)}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'group flex items-center gap-4 py-3.5 transition-colors sm:gap-6 lg:py-4',
                              active ? 'text-gold' : 'text-foreground hover:text-gold-light',
                            )}
                          >
                            <span
                              dir="ltr"
                              className={cn(
                                'w-6 shrink-0 font-mono text-[10px] tracking-[0.08em] transition-colors',
                                active ? 'text-gold' : 'text-ivory/35 group-hover:text-gold',
                              )}
                            >
                              {`0${index + 1}`}
                            </span>
                            <span
                              className={cn(
                                'text-[clamp(1.35rem,2.6vw,2.25rem)] leading-[1.4]',
                                locale === 'fa' ? 'font-display font-bold' : 'font-serif font-medium leading-[1.1]',
                              )}
                            >
                              {item.label}
                            </span>
                            <span
                              className={cn(
                                'ms-auto block h-px transition-all duration-500',
                                active
                                  ? 'w-10 bg-gold'
                                  : 'w-0 bg-gold/60 group-hover:w-8',
                              )}
                              aria-hidden
                            />
                            <ArrowUpRight
                              className="size-4 shrink-0 text-gold/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                              aria-hidden
                            />
                          </Link>
                        </motion.li>
                      )
                    })}
                  </ul>
                </nav>

                <motion.aside
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.5, ease: EASE_OUT }}
                  className="hidden flex-col justify-between gap-10 lg:col-span-4 lg:col-start-9 lg:flex"
                >
                  <div>
                    <p
                      className={cn(
                        'flex items-center gap-3 text-gold',
                        locale === 'fa' ? 'text-xs font-medium' : 'font-serif text-[10px] uppercase tracking-[0.24em]',
                      )}
                    >
                      <span className="h-px w-8 bg-gold" aria-hidden />
                      {content.intro.eyebrow}
                    </p>
                    <p
                      className={cn(
                        'mt-5 text-ivory',
                        locale === 'fa'
                          ? 'font-display text-[clamp(1.7rem,2.5vw,2.5rem)] font-extrabold leading-[1.4]'
                          : 'font-serif text-[clamp(1.8rem,2.4vw,2.5rem)] font-medium leading-[1.1]',
                      )}
                    >
                      {content.intro.identity.name}
                    </p>
                    <p
                      className={cn(
                        'mt-3',
                        locale === 'fa'
                          ? 'text-[13px] font-medium leading-7 text-gold'
                          : 'font-serif text-sm uppercase tracking-[0.16em] text-gold',
                      )}
                    >
                      {content.intro.identity.role}
                    </p>
                    <p
                      className={cn(
                        'mt-4 max-w-sm',
                        locale === 'fa'
                          ? 'text-[13px] leading-7 text-muted-foreground'
                          : 'text-sm leading-7 text-muted-foreground',
                      )}
                    >
                      «{content.intro.identity.tagline}»
                    </p>
                  </div>

                  <ul className="flex flex-col gap-4 border-t border-border pt-6">
                    <li>
                      <a
                        href={profile.phoneHref}
                        className="group flex items-center gap-3 text-sm text-ivory/85 transition-colors hover:text-gold"
                      >
                        <Phone className="size-4 text-gold" aria-hidden />
                        <span dir="ltr">{profile.phone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${profile.email}`}
                        className="group flex items-center gap-3 text-sm text-ivory/85 transition-colors hover:text-gold"
                      >
                        <Mail className="size-4 text-gold" aria-hidden />
                        <span dir="ltr">{profile.email}</span>
                      </a>
                    </li>
                    <li>
                      <Link
                        href={alternatePath(targetLocale, pathname)}
                        hrefLang={targetLocale}
                        className="group flex items-center gap-3 text-sm text-ivory/85 transition-colors hover:text-gold"
                      >
                        <Globe className="size-4 text-gold" aria-hidden />
                        {common.languageSwitch}
                      </Link>
                    </li>
                  </ul>
                </motion.aside>
              </div>
            </div>

            <div className="relative shrink-0 border-t border-border px-5 py-4 sm:px-8 lg:hidden">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
                <a href={profile.phoneHref} dir="ltr" className="text-muted-foreground transition-colors hover:text-gold">
                  {profile.phone}
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  dir="ltr"
                  className="text-muted-foreground transition-colors hover:text-gold"
                >
                  {profile.email}
                </a>
                <Link
                  href={alternatePath(targetLocale, pathname)}
                  hrefLang={targetLocale}
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-gold"
                >
                  <Globe className="size-3.5" aria-hidden />
                  {common.languageSwitch}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
