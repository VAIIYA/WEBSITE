import type { DescriptionBlock } from '@/lib/portfolio'

export const p = (text: string): DescriptionBlock => ({ t: 'p', text })
export const h = (text: string): DescriptionBlock => ({ t: 'h', text })
export const ul = (...items: string[]): DescriptionBlock => ({ t: 'ul', items })

/** Translated text of one game or app. Everything else (images, links, facts) comes from lib/portfolio.ts. */
export interface AppText {
  summary: string
  about: DescriptionBlock[]
}
