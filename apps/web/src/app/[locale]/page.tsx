import type { Metadata } from 'next'
import { nonDefaultLocales, type Locale } from '../../content/site'
import { LandingRoute } from '../../lib/LandingRoute'
import { pageMetadata } from '../../lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return nonDefaultLocales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata(locale as Locale)
}

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return <LandingRoute locale={locale as Locale} />
}
