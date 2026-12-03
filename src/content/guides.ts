import data from './guides.json'

/**
 * How-to guides for people searching for help with a Yahoo calendar on their phone.
 * Text lives in guides.json so scripts/finish-seo.mjs can also bake it into each page's static
 * HTML (crawlers that don't run JS still see it). Inline links use `[text](url)`; a url starting
 * with `/` is a page on this site.
 *
 * Wording rules (App Store 4.1(a)): Yahoo only describes what the reader already uses ("your Yahoo
 * calendar"), never as YCal's brand; every page says YCal is independent; claims match the app.
 */
export type GuideSection = {
  heading: string
  paras?: string[]
  steps?: string[]
  bullets?: string[]
  /** Show the store buttons after this section. */
  cta?: boolean
}

export type Guide = {
  slug: string
  title: string
  metaTitle: string
  description: string
  summary: string
  intro: string[]
  sections: GuideSection[]
  faq?: { q: string; a: string }[]
}

export const GUIDES_UPDATED: string = data.updated
export const GUIDES: Guide[] = data.guides

export function findGuide(slug: string | undefined): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}
