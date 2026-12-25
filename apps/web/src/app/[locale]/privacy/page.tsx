import type { Metadata } from 'next'
import { PrivacyPage } from '../../../components/public-site/PrivacyPage'
import { content, nonDefaultLocales, type Locale } from '../../../content/site'
import { pageMetadata } from '../../../lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return nonDefaultLocales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata(locale as Locale, 'privacy')
}

export default async function LocalePrivacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return <PrivacyPage c={content[locale as Locale]} />
}
