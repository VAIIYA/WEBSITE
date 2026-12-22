import { cookies, headers } from 'next/headers'
import { LOCALE_COOKIE, isLocale, matchLocale, type Locale } from './config'
import { dictionaries, type Dictionary } from './dictionaries'

/** The visitor's language: their saved choice, otherwise detected from the browser. */
export function getLocale(): Locale {
  const saved = cookies().get(LOCALE_COOKIE)?.value
  if (isLocale(saved)) return saved
  return matchLocale(headers().get('accept-language'))
}

export function getDictionary(): Dictionary {
  return dictionaries[getLocale()]
}
