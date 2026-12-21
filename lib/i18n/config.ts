/** Supported site languages. URLs never change per language; the language is stored in a cookie. */
export const locales = ['en', 'nl', 'de', 'es', 'ru'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'
export const LOCALE_COOKIE = 'vaiiya-lang'

/** Names shown in the language picker, each in its own language. */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  nl: 'Nederlands',
  de: 'Deutsch',
  es: 'Español',
  ru: 'Русский',
}

/** Value for og:locale. */
export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  nl: 'nl_NL',
  de: 'de_DE',
  es: 'es_ES',
  ru: 'ru_RU',
}

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value)
}

/** Pick the best supported language from an Accept-Language header, e.g. "nl-NL,nl;q=0.9,en;q=0.8". */
export function matchLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return defaultLocale
  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';')
      const q = params.find((p) => p.trim().startsWith('q='))
      return { base: tag.trim().toLowerCase().split('-')[0], q: q ? parseFloat(q.trim().slice(2)) : 1 }
    })
    .filter((x) => x.base && !Number.isNaN(x.q) && x.q > 0)
    .sort((a, b) => b.q - a.q)
  for (const { base } of ranked) if (isLocale(base)) return base
  return defaultLocale
}
