import type { PortfolioApp } from '@/lib/portfolio'
import type { Locale } from '../config'
import type { AppText } from './blocks'
import { nl } from './nl'
import { de } from './de'
import { es } from './es'
import { ru } from './ru'

const translations: Partial<Record<Locale, Record<string, AppText>>> = { nl, de, es, ru }

/** The app with its summary and description in the given language; falls back to English when no translation exists. */
export function localizeApp(app: PortfolioApp, locale: Locale): PortfolioApp {
  const text = translations[locale]?.[app.id]
  return text ? { ...app, summary: text.summary, about: text.about } : app
}
