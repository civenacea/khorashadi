'use client'

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronsDown } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/button-link'
import { ARCH_BASE } from '@/content/media'
import type { Content } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { BimScene, CadScene, FacadeScene, SketchScene, StructureScene } from './scenes'

type Intro = Content['intro']
type Frame = Intro['frames'][number]

/** Scroll progress (0..1 of the track) that resolves each frame. */
const STAGE_THRESHOLDS = [0.115, 0.315, 0.46, 0.61, 0.805]
/** Scroll positions the rail links jump to: centre of each frame. */
const STAGE_TARGETS = [0.045, 0.21, 0.385, 0.535, 0.715, 0.94]

const PHOTO_ALT: Record<Locale, string> = {
  fa: 'نمای غروب ساختمان چهارطبقه معاصر با حجم کنسولی سنگ آهک، هسته بتنی و لابی شیشه‌ای رو به استخر بازتابنده',
  en: 'Dusk view of a contemporary four-storey residence with a limestone cantilever, concrete core and glazed lobby facing a reflecting pool',
}

function stageFor(progress: number) {
  let stage = 0
  for (const threshold of STAGE_THRESHOLDS) if (progress >= threshold) stage += 1
  return stage
}

/** Splits text around a keyword so the accent can carry the champagne gold. */
function Highlighted({ text, accent }: { text: string; accent: string }) {
  const index = accent ? text.indexOf(accent) : -1
  if (index < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, index)}
      <span className="text-gold-light">{accent}</span>
      {text.slice(index + accent.length)}
    </>
  )
}

/* ------------------------------------------------------------------ *
 * Typography blocks
 * ------------------------------------------------------------------ */

function FrameNumber({ index, total }: { index: number; total: number }) {
  return (
    <span className="flex items-center gap-2">
      <span dir="ltr" className="font-mono text-[11px] tracking-[0.08em] text-gold-light">
        {`0${index + 1}`}
      </span>
      <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
      <span dir="ltr" className="font-mono text-[10px] text-ivory/35">
        {`/ 0${total}`}
      </span>
    </span>
  )
}

function StoryTitle({ locale, frame, index, total }: { locale: Locale; frame: Frame; index: number; total: number }) {
  const isFa = locale === 'fa'

  return (
    <div>
      <p
        className={cn(
          'flex flex-wrap items-center gap-x-3 gap-y-2 text-gold',
          isFa ? 'text-xs font-medium' : 'font-serif text-[10px] uppercase tracking-[0.24em]',
        )}
      >
        <FrameNumber index={index} total={total} />
        <span className="h-3 w-px bg-gold/40" aria-hidden="true" />
        <span>{frame.name}</span>
        {frame.latin.toUpperCase() !== frame.name.toUpperCase() && (
          <span
            className={cn(
              'text-gold/65',
              isFa ? 'font-serif text-[10px] uppercase tracking-[0.26em]' : 'text-[10px] tracking-[0.26em]',
            )}
          >
            {frame.latin}
          </span>
        )}
      </p>

      <blockquote className="mt-5">
        <p
          className={cn(
            'text-ivory text-pretty',
            isFa
              ? 'font-display text-[clamp(1.45rem,2.55vw,2.55rem)] font-extrabold leading-[1.55]'
              : 'font-serif text-[clamp(1.65rem,2.7vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em]',
          )}
        >
          <Highlighted text={frame.quote} accent={frame.accent} />
        </p>

        <p
          dir={isFa ? 'ltr' : 'rtl'}
          lang={isFa ? 'en' : 'fa'}
          className={cn(
            'mt-5 hidden text-ivory/55 sm:block',
            isFa
              ? 'text-right font-serif text-[11px] uppercase leading-[1.7] tracking-[0.2em]'
              : 'text-left font-display text-[13px] font-medium leading-7',
          )}
        >
          {frame.quoteAlt}
        </p>
      </blockquote>
    </div>
  )
}

function IdentityBlock({ locale, intro, className }: { locale: Locale; intro: Intro; className?: string }) {
  const isFa = locale === 'fa'
  const { identity } = intro
  const accent = isFa ? 'جزئیات اجرا' : 'final detail'
  const quoteOpen = isFa ? '«' : '“'
  const quoteClose = isFa ? '»' : '”'

  return (
    <div className={className}>
      <p
        className={cn(
          'flex items-center gap-3 text-gold-light',
          isFa ? 'text-xs font-medium' : 'font-serif text-[11px] uppercase tracking-[0.3em]',
        )}
      >
        <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
        {identity.eyebrow}
      </p>

      <p
        className={cn(
          'mt-4 text-ivory text-balance',
          isFa
            ? 'font-display text-[clamp(1.85rem,4.1vw,3.55rem)] font-black leading-[1.42]'
            : 'font-serif text-[clamp(2rem,4vw,3.45rem)] font-medium leading-[1.05] tracking-[-0.015em]',
        )}
      >
        {identity.name}
      </p>

      <p
        className={cn(
          'mt-3 text-gold',
          isFa ? 'text-[clamp(0.98rem,1.55vw,1.35rem)] font-semibold' : 'font-serif text-lg uppercase tracking-[0.16em] sm:text-xl',
        )}
      >
        {identity.role}
      </p>

      <p
        className={cn(
          'mt-5 max-w-2xl text-pretty text-ivory',
          isFa
            ? 'font-display text-[clamp(1.1rem,2vw,1.8rem)] font-bold leading-[1.85]'
            : 'font-serif text-[clamp(1.25rem,2.2vw,1.85rem)] font-medium leading-[1.3]',
        )}
      >
        <span className="text-gold-light">{quoteOpen}</span>
        <Highlighted text={identity.tagline} accent={accent} />
        <span className="text-gold-light">{quoteClose}</span>
      </p>

      <p
        dir={isFa ? 'ltr' : 'rtl'}
        lang={isFa ? 'en' : 'fa'}
        className={cn(
          'mt-3 text-ivory/55',
          isFa ? 'text-right font-serif text-[11px] uppercase tracking-[0.2em]' : 'text-left font-display text-[13px] font-medium',
        )}
      >
        {identity.nameAlt} · {identity.roleAlt}
      </p>
      <p className="sr-only">{identity.taglineAlt}</p>

      <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
        {intro.ctas.map((cta) => (
          <ButtonLink key={cta.path} href={localePath(locale, cta.path)} variant={cta.variant}>
            {cta.label}
          </ButtonLink>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Static finale — reduced motion and skip-safe fallback
 * ------------------------------------------------------------------ */

function FinaleFrame({ locale, content }: { locale: Locale; content: Content }) {
  const { intro } = content

  return (
    <section id="intro" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <Image
          src={ARCH_BASE.dusk.src}
          alt={PHOTO_ALT[locale]}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[52%_46%]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to top, rgba(9,9,9,0.97) 0%, rgba(9,9,9,0.86) 24%, rgba(9,9,9,0.5) 50%, rgba(9,9,9,0.1) 72%, rgba(9,9,9,0) 86%)',
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,9,0.58),rgba(9,9,9,0.16)_36%,rgba(9,9,9,0)_58%)] rtl:bg-[linear-gradient(to_left,rgba(9,9,9,0.58),rgba(9,9,9,0.16)_36%,rgba(9,9,9,0)_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_35%,rgba(198,166,107,0.1),transparent_56%)]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pb-12 lg:pt-36">
        <h1 className="sr-only">
          {intro.identity.name} — {intro.identity.role}. {intro.identity.tagline}
        </h1>
        <IdentityBlock locale={locale} intro={intro} className="w-full max-w-[820px]" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * The film — one pinned, continuous camera journey through six frames
 * ------------------------------------------------------------------ */

function Film({ locale, content, onSkip }: { locale: Locale; content: Content; onSkip: () => void }) {
  const { intro } = content
  const isFa = locale === 'fa'
  const frames = intro.frames
  const total = frames.length
  const trackRef = useRef<HTMLElement>(null)
  const auto = useMotionValue(0)

  const [stage, setStage] = useState(0)
  // The drawings are decorative (aria-hidden): mount them after hydration so the
  // server HTML stays light, then draw immediately on the first client frame.
  const [drawingsMounted, setDrawingsMounted] = useState(false)

  const { scrollYProgress: s } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })

  useEffect(() => {
    setDrawingsMounted(true)
  }, [])

  // The sketch draws itself on load; scroll only accelerates it.
  useEffect(() => {
    const controls = animate(auto, 1, { duration: 3.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [auto])

  useMotionValueEvent(s, 'change', (value) => {
    const next = stageFor(value)
    setStage((prev) => (prev === next ? prev : next))
  })

  /* ----- per-frame local progress ----- */
  const scrollDraw = useTransform(s, [0, 0.11], [0, 1], { clamp: true })
  const draw = useTransform([scrollDraw, auto], ([scrollValue, autoValue]) =>
    Math.max(scrollValue as number, autoValue as number),
  )
  const p2 = useTransform(s, [0.115, 0.3], [0, 1], { clamp: true })
  const p3 = useTransform(s, [0.315, 0.45], [0, 1], { clamp: true })
  const p4 = useTransform(s, [0.462, 0.572], [0, 1], { clamp: true })
  const p5 = useTransform(s, [0.61, 0.775], [0, 1], { clamp: true })

  /* ----- scene crossfades and camera push ----- */
  const sketchOpacity = useTransform(s, [0.105, 0.155], [1, 0], { clamp: true })
  const sketchScale = useTransform(s, [0, 0.155], [1, 0.965], { clamp: true })

  const cadOpacity = useTransform(s, [0.105, 0.152, 0.305, 0.342], [0, 1, 1, 0], { clamp: true })
  const cadScale = useTransform(s, [0.105, 0.2, 0.305, 0.342], [1.05, 1.01, 1, 0.98], { clamp: true })

  const bimOpacity = useTransform(s, [0.318, 0.356, 0.455, 0.498], [0, 1, 1, 0], { clamp: true })
  const bimScale = useTransform(s, [0.318, 0.395, 0.455, 0.498], [0.94, 1, 1, 1.035], { clamp: true })

  const structOpacity = useTransform(s, [0.456, 0.496, 0.606, 0.648], [0, 1, 1, 0], { clamp: true })
  const structScale = useTransform(s, [0.456, 0.52, 0.606, 0.648], [0.96, 1, 1, 1.035], { clamp: true })

  const facadeOpacity = useTransform(s, [0.608, 0.648, 0.828, 0.872], [0, 1, 1, 0], { clamp: true })
  const facadeScale = useTransform(s, [0.608, 0.7, 0.872], [0.965, 1, 1.06], { clamp: true })

  /* ----- finale photograph ----- */
  const photoOpacity = useTransform(s, [0.812, 0.872], [0, 1], { clamp: true })
  const photoScale = useTransform(s, [0.812, 1], [1.16, 1], { clamp: true })
  const morphGlow = useTransform(s, [0.79, 0.846, 0.906], [0, 1, 0], { clamp: true })

  /* ----- film UI ----- */
  const titleOpacity = useTransform(s, [0, 0.785, 0.828], [1, 1, 0], { clamp: true })
  const titleY = useTransform(s, [0.785, 0.828], [0, -18], { clamp: true })
  const uiOpacity = useTransform(s, [0.816, 0.862], [1, 0], { clamp: true })
  const uiEvents = useTransform(s, (value) => (value > 0.876 ? 'none' : 'auto'))

  const brandOpacity = useTransform(s, [0.858, 0.94], [0, 1], { clamp: true })
  const brandY = useTransform(s, [0.858, 0.94], [42, 0], { clamp: true })
  const brandEvents = useTransform(s, (value) => (value > 0.9 ? 'auto' : 'none'))

  const amberOpacity = useTransform(s, [0, 0.3, 0.55, 0.9], [0.26, 0.4, 0.62, 0.3], { clamp: true })
  const blueprintBackdrop = useTransform(s, [0.1, 0.16, 0.31, 0.36], [0, 1, 1, 0], { clamp: true })

  const hintAfterAuto = useTransform(auto, [0.84, 1], [0, 1], { clamp: true })
  const hintBeforeScroll = useTransform(s, [0, 0.02], [1, 0], { clamp: true })
  const hintOpacity = useTransform([hintAfterAuto, hintBeforeScroll], ([afterAuto, beforeScroll]) =>
    Math.min(afterAuto as number, beforeScroll as number),
  )

  const goToStage = (index: number) => {
    const element = trackRef.current
    if (!element) return
    const max = element.offsetHeight - window.innerHeight
    window.scrollTo({ top: element.offsetTop + STAGE_TARGETS[index] * max, behavior: 'smooth' })
  }

  const activeFrame = frames[Math.min(stage, total - 1)]

  return (
    <section
      id="intro"
      ref={trackRef}
      className="relative h-[620svh] bg-background sm:h-[700svh] lg:h-[780svh]"
      aria-label={intro.eyebrow}
    >
      <h1 className="sr-only">
        {intro.identity.name} — {intro.identity.role}. {intro.identity.tagline}
      </h1>

      <div className="sticky top-0 flex h-svh w-full flex-col overflow-hidden bg-background">
        {/* Ambience */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-blueprint opacity-[0.2] [mask-image:radial-gradient(ellipse_at_50%_48%,black,transparent_76%)]" />
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(198,166,107,0.14),transparent_62%)]"
            style={{ opacity: amberOpacity }}
          />
        </div>

        {/* Frame 06 — the finished building at dusk */}
        <motion.div
          className="absolute inset-0 z-10"
          style={{ opacity: photoOpacity }}
          aria-hidden={stage !== 5}
        >
          <motion.div className="absolute inset-0" style={{ scale: photoScale }}>
            <Image
              src={ARCH_BASE.dusk.src}
              alt={PHOTO_ALT[locale]}
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[52%_46%]"
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to top, rgba(9,9,9,0.97) 0%, rgba(9,9,9,0.86) 22%, rgba(9,9,9,0.5) 46%, rgba(9,9,9,0.1) 68%, rgba(9,9,9,0) 82%)',
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,9,0.58),rgba(9,9,9,0.16)_36%,rgba(9,9,9,0)_58%)] rtl:bg-[linear-gradient(to_left,rgba(9,9,9,0.58),rgba(9,9,9,0.16)_36%,rgba(9,9,9,0)_58%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_66%_36%,rgba(198,166,107,0.1),transparent_56%)]" />
        </motion.div>

        {/* Drafting grid behind frame 02 */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 bg-blueprint-fine"
          style={{ opacity: blueprintBackdrop }}
          aria-hidden="true"
        />

        {/* Warm bloom that carries the facade drawing into the photograph */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-[15] bg-[radial-gradient(ellipse_at_50%_54%,rgba(255,231,190,0.34),rgba(198,166,107,0.12)_36%,transparent_68%)]"
          style={{ opacity: morphGlow }}
          aria-hidden="true"
        />

        {/* Stage: narrative column + plate */}
        <div className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col px-5 pb-2 pt-[86px] sm:px-8 lg:flex-row lg:gap-5 lg:px-12 lg:pb-3 lg:pt-[98px]">
          <motion.div
            className="relative z-30 w-full shrink-0 lg:w-[35%] lg:max-w-[480px] lg:pe-1 xl:w-[34%]"
            style={{ opacity: titleOpacity, y: titleY }}
          >
            {stage < total - 1 ? (
              <div
                key={stage}
                className={cn(
                  'max-w-[92vw] lg:max-w-none',
                  stage === 0 ? 'animate-intro-title' : 'animate-stage-caption',
                )}
              >
                <StoryTitle locale={locale} frame={activeFrame} index={stage} total={total - 1} />
              </div>
            ) : null}
          </motion.div>

          {/* Frames 01–05 — one continuous drawing, built from the same geometry */}
          <div className="pointer-events-none relative z-20 -mx-3 mt-2 min-h-0 w-[calc(100%+1.5rem)] flex-1 sm:mx-0 sm:w-full lg:me-[84px] lg:mt-0 xl:me-[104px]">
            {drawingsMounted && (
              <>
                <motion.div className="absolute inset-0" style={{ opacity: sketchOpacity }}>
                  <SketchScene progress={draw} zoom={sketchScale} />
                </motion.div>
                <motion.div className="absolute inset-0" style={{ opacity: cadOpacity }}>
                  <CadScene progress={p2} zoom={cadScale} />
                </motion.div>
                <motion.div className="absolute inset-0" style={{ opacity: bimOpacity }}>
                  <BimScene progress={p3} zoom={bimScale} />
                </motion.div>
                <motion.div className="absolute inset-0" style={{ opacity: structOpacity }}>
                  <StructureScene progress={p4} zoom={structScale} />
                </motion.div>
                <motion.div className="absolute inset-0" style={{ opacity: facadeOpacity }}>
                  <FacadeScene progress={p5} zoom={facadeScale} />
                </motion.div>
              </>
            )}

            {/* Scroll hint */}
            <motion.div
              className="absolute inset-x-0 bottom-1 z-30 hidden justify-center sm:flex"
              style={{ opacity: hintOpacity }}
              aria-hidden="true"
            >
              <span className="flex flex-col items-center gap-2.5 bg-background/70 px-4 py-3 text-[11px] text-ivory/70 backdrop-blur-[2px]">
                <span className="relative block h-7 w-px overflow-hidden bg-border">
                  <span className="absolute inset-0 block animate-scroll-line bg-gold" />
                </span>
                {intro.scrollHint}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Rail — six frames */}
        <motion.nav
          aria-label={intro.eyebrow}
          className="absolute end-2 top-[47%] z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex xl:end-4"
          style={{ opacity: uiOpacity, pointerEvents: uiEvents }}
        >
          {frames.map((item, index) => {
            const active = index === stage
            return (
              <button
                key={item.latin}
                type="button"
                dir="ltr"
                onClick={() => goToStage(index)}
                aria-current={active ? 'step' : undefined}
                className="group flex cursor-pointer items-center gap-3 text-start"
              >
                <span
                  className={cn(
                    'w-5 font-mono text-[10px] tracking-[0.06em] transition-colors duration-500',
                    active ? 'text-gold-light' : 'text-ivory/35 group-hover:text-ivory/70',
                  )}
                >
                  {`0${index + 1}`}
                </span>
                <span
                  className={cn(
                    'block h-px transition-all duration-500',
                    active ? 'w-8 bg-gold' : 'w-3.5 bg-ivory/25 group-hover:w-5 group-hover:bg-ivory/50',
                  )}
                  aria-hidden="true"
                />
                <span className="flex min-w-[82px] flex-col">
                  <span
                    className={cn(
                      'transition-colors duration-500',
                      isFa ? 'text-[12.5px] font-medium' : 'font-serif text-[10.5px] uppercase tracking-[0.2em]',
                      active ? 'text-ivory' : 'text-ivory/40 group-hover:text-ivory/75',
                    )}
                  >
                    {item.name}
                  </span>
                  {active && (
                    <span className="mt-0.5 font-serif text-[8.5px] uppercase tracking-[0.26em] text-gold/80">
                      {item.latin}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </motion.nav>

        {/* Caption bar + skip */}
        <motion.div
          className="relative z-30 shrink-0 border-t border-border/60 bg-background/30 backdrop-blur-[2px]"
          style={{ opacity: uiOpacity, pointerEvents: uiEvents }}
        >
          <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-4 px-5 py-3 sm:gap-6 sm:px-8 lg:px-12">
            <div className="min-w-0 flex-1 lg:max-w-3xl">
              <div className="flex items-center gap-3">
                <FrameNumber index={Math.min(stage, total - 1)} total={total} />
                <span
                  className={cn(
                    'text-ivory/85',
                    isFa ? 'text-xs font-medium' : 'font-serif text-[11px] uppercase tracking-[0.24em]',
                  )}
                >
                {activeFrame.name}
              </span>
                {activeFrame.latin.toUpperCase() !== activeFrame.name.toUpperCase() && (
                  <span className="hidden text-ivory/35 sm:inline">
                    <span className="font-serif text-[9px] uppercase tracking-[0.26em]">{activeFrame.latin}</span>
                  </span>
                )}
              </div>

              <div className="relative mt-2 h-[42px] sm:h-[40px]">
                <p
                  key={stage}
                  className="animate-stage-caption max-w-2xl text-xs leading-6 text-ivory/65 line-clamp-2"
                >
                  {activeFrame.caption}
                </p>
              </div>

              {/* Mobile frame progress */}
              <div className="mt-3 flex items-center gap-1.5 lg:hidden" aria-hidden="true">
                {frames.map((item, index) => (
                  <span
                    key={item.latin}
                    className={cn(
                      'block h-0.5 transition-all duration-500',
                      index === stage ? 'w-6 bg-gold' : index < stage ? 'w-4 bg-gold/40' : 'w-4 bg-ivory/15',
                    )}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onSkip}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 border border-border/80 px-3.5 py-2 text-[11px] text-ivory/65 transition-colors duration-300 hover:border-gold/60 hover:text-gold sm:px-4 sm:text-xs"
            >
              {intro.skip}
              <ChevronsDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Frame 06 — final brand reveal */}
        <div
          className="pointer-events-none absolute inset-0 z-40 flex items-end"
          aria-hidden={stage !== total - 1}
          inert={stage !== total - 1}
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-end px-5 pb-7 sm:px-8 sm:pb-9 lg:px-12 lg:pb-12">
            <motion.div
              className="w-full max-w-[840px]"
              style={{ opacity: brandOpacity, y: brandY, pointerEvents: brandEvents }}
            >
              <IdentityBlock locale={locale} intro={intro} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Entry
 * ------------------------------------------------------------------ */

export function CinematicIntro({ locale, content }: { locale: Locale; content: Content }) {
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [skipped, setSkipped] = useState(false)

  // Resolve the motion preference after hydration so server markup and the
  // first client render always agree.
  useEffect(() => {
    setMounted(true)
  }, [])

  const reduce = mounted && prefersReduced

  const handleSkip = () => {
    setSkipped(true)
    // The track collapses to the static finale; land the visitor on the content below it.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const element = document.getElementById('intro')
        if (!element) return
        window.scrollTo({
          top: element.offsetTop + element.offsetHeight,
          behavior: 'instant' as ScrollBehavior,
        })
      })
    })
  }

  if (reduce || skipped) {
    return <FinaleFrame locale={locale} content={content} />
  }

  return <Film locale={locale} content={content} onSkip={handleSkip} />
}
