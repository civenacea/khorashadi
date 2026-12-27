'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { GalleryPhoto } from '@/content/types'
import type { Locale } from '@/lib/i18n'
import { EASE_OUT, goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'

interface GalleryGridProps {
  photos: GalleryPhoto[]
  labels: { open: string; close: string; prev: string; next: string }
  locale: Locale
}

export function GalleryGrid({ photos, labels, locale }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)
  const reduce = useReducedMotion()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const close = useCallback(() => {
    setActiveIndex(null)
    lastTriggerRef.current?.focus()
  }, [])

  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) =>
        current === null ? current : (current + direction + photos.length) % photos.length,
      )
    },
    [photos.length],
  )

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      const isRtl = document.documentElement.dir === 'rtl'
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(isRtl ? -1 : 1)
      if (event.key === 'ArrowLeft') step(isRtl ? 1 : -1)

      if (event.key === 'Tab') {
        const dialog = document.getElementById('gallery-dialog')
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled])')
        if (!dialog || !focusable?.length) return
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
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, close, step])

  const active = activeIndex === null ? null : photos[activeIndex]

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
        {photos.map((photo, index) => (
          <figure key={photo.id} className="mb-5 break-inside-avoid lg:mb-6">
            <button
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget
                setActiveIndex(index)
              }}
              aria-label={`${labels.open}: ${photo.caption}`}
              className="group relative block w-full overflow-hidden bg-surface text-start"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <span
                className="absolute inset-0 bg-linear-to-t from-background/80 via-background/5 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden
              />
              <span
                className="absolute start-0 top-0 h-8 w-8 border-s border-t border-gold/0 transition-colors duration-500 group-hover:border-gold"
                aria-hidden
              />
              <span
                className="absolute end-0 bottom-0 h-8 w-8 border-e border-b border-gold/0 transition-colors duration-500 group-hover:border-gold"
                aria-hidden
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-3">
              <span className="text-sm text-ivory/90">{photo.caption}</span>
              <span className={cn('shrink-0', goldLabel(locale))}>{photo.tag}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {active && activeIndex !== null && (
          <motion.div
            id="gallery-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4 sm:px-8">
              <span dir="ltr" className="font-serif text-xs tracking-[0.24em] text-gold">
                {activeIndex + 1} / {photos.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label={labels.close}
                className="inline-flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:border-gold/60 hover:text-gold"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-16">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={labels.prev}
                className="absolute start-3 z-10 inline-flex size-11 items-center justify-center border border-border bg-background/60 text-foreground backdrop-blur transition-colors hover:border-gold/60 hover:text-gold sm:start-6"
              >
                <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
              </button>

              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="relative h-full w-full max-w-5xl"
              >
                <Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-contain" />
              </motion.div>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label={labels.next}
                className="absolute end-3 z-10 inline-flex size-11 items-center justify-center border border-border bg-background/60 text-foreground backdrop-blur transition-colors hover:border-gold/60 hover:text-gold sm:end-6"
              >
                <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
              </button>
            </div>

            <div className="shrink-0 border-t border-border px-5 py-4 text-center sm:px-8">
              <p className="text-sm text-ivory/90">{active.caption}</p>
              <p className="mx-auto mt-1 max-w-2xl text-xs leading-6 text-muted-foreground">{active.alt}</p>
            </div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}
