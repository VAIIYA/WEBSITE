import type { Locale } from '../config'
import { en, type Dictionary } from './en'
import { nl } from './nl'
import { de } from './de'
import { es } from './es'
import { ru } from './ru'

export type { Dictionary }
export const dictionaries: Record<Locale, Dictionary> = { en, nl, de, es, ru }
