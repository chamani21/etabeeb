import type { Metadata } from 'next'
import { DoctorPage } from '../../../components/public-site/DoctorPage'
import { content, nonDefaultLocales, type Locale } from '../../../content/site'
import { doctorJsonLd, pageMetadata } from '../../../lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return nonDefaultLocales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata(locale as Locale, 'doctor')
}

export default async function LocaleDoctor({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: doctorJsonLd(locale as Locale) }} />
      <DoctorPage c={content[locale as Locale]} />
    </>
  )
}
