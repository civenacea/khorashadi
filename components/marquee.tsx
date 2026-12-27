interface MarqueeProps {
  items: string[]
  label: string
}

const PERSIAN = /[\u0600-\u06FF]/

/** Keyword band between sections. Direction is pinned to LTR so the track loops seamlessly in both locales. */
export function Marquee({ items, label }: MarqueeProps) {
  const track = [...items, ...items]

  return (
    <section aria-label={label} dir="ltr" className="relative overflow-hidden border-y border-border bg-surface py-5">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {track.map((item, index) => {
          // Persian words must stay in a Persian-capable face with no added tracking,
          // otherwise the joined letters break. Latin items alternate serif / sans.
          const persian = PERSIAN.test(item)
          const odd = index % 2 === 1
          const fontClass = persian
            ? odd
              ? 'font-sans text-[15px] font-medium text-gold/90'
              : 'font-sans text-[15px] text-ivory/90'
            : odd
              ? 'font-serif text-[15px] uppercase tracking-[0.16em] text-gold/90'
              : 'font-sans text-[15px] text-ivory/90'

          return (
            <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-10 pe-10">
              <span dir="auto" className={`whitespace-nowrap ${fontClass}`}>
                {item}
              </span>
              <span className="size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden />
            </span>
          )
        })}
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 start-0 w-24 bg-linear-to-r from-surface to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 end-0 w-24 bg-linear-to-l from-surface to-transparent"
        aria-hidden
      />
    </section>
  )
}
