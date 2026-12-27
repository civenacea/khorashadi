import type { Locale } from './i18n'

/** Persian display headings use Vazirmatn; English display headings use Bodoni Moda. */
export function headingFont(locale: Locale): string {
  return locale === 'fa' ? 'font-sans font-semibold' : 'font-serif font-medium'
}

/** Latin small-caps labels get wide tracking; Persian labels must stay connected. */
export function eyebrowTracking(locale: Locale): string {
  return locale === 'fa' ? 'tracking-normal' : 'uppercase tracking-[0.3em]'
}

/**
 * Small gold label above titles and on cards.
 * Latin labels use Bodoni caps with wide tracking; Persian uses connected Vazirmatn
 * because letter-spacing breaks the visual joining of Arabic script.
 */
export function goldLabel(locale: Locale): string {
  return locale === 'fa'
    ? 'font-sans text-xs font-medium tracking-normal text-gold'
    : 'font-serif text-[11px] font-medium uppercase tracking-[0.24em] text-gold'
}

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

const PERSIAN_SCRIPT = /[\u0600-\u06FF]/

/**
 * True when two labels share a writing system, so pairing them reads as a duplicate
 * ("ABOUT · About me"). Persian captions next to Latin section markers stay in place.
 */
export function sameScript(a: string, b: string): boolean {
  return PERSIAN_SCRIPT.test(a) === PERSIAN_SCRIPT.test(b)
}
