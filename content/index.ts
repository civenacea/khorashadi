import type { Locale } from '@/lib/i18n'
import { en } from './en'
import { fa } from './fa'
import type { Content } from './types'

const dictionary: Record<Locale, Content> = { fa, en }

export function getContent(locale: Locale): Content {
  return dictionary[locale]
}

export type { Content }
