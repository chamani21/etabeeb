import type { MetadataRoute } from 'next'
import { locales } from '../content/site'
import { absoluteUrl } from '../lib/seo'

const LAST_MODIFIED = new Date('2026-12-25')

export default function sitemap(): MetadataRoute.Sitemap {
  return (['', 'doctor', 'privacy'] as const).flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, page),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: page === '' ? (locale === 'ps' ? 1 : 0.8) : page === 'doctor' ? 0.7 : 0.3,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, page)])) },
    })),
  )
}
