import { notFound } from 'next/navigation'
import '../globals.css'
import { content, nonDefaultLocales, type Locale } from '../../content/site'
import { notoNaskhArabic } from '../../lib/fonts'

export const dynamicParams = false

export function generateStaticParams() {
  return nonDefaultLocales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!(nonDefaultLocales as readonly string[]).includes(locale)) notFound()
  const c = content[locale as Locale]
  return (
    <html lang={c.locale} dir={c.dir} className={notoNaskhArabic.variable}>
      <body className="bg-surface text-on-surface font-sans antialiased">{children}</body>
    </html>
  )
}
