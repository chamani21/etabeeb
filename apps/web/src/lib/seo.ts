import type { Metadata } from 'next'
import {
  BASE_PATH,
  SITE_ORIGIN,
  SITE_URL,
  WHATSAPP_NUMBER,
  content,
  localePath,
  locales,
  type Locale,
  type Page,
} from '../content/site'

export function absoluteUrl(locale: Locale, page: Page = ''): string {
  const path = localePath(locale, page)
  // The bare base path ('/etabeeb') is served without a trailing slash; '/etabeeb/' redirects.
  if (path === '/') return BASE_PATH ? SITE_URL : `${SITE_ORIGIN}/`
  return `${SITE_URL}${path}`
}

export function pageMetadata(locale: Locale, page: Page = ''): Metadata {
  const c = content[locale]
  const title =
    page === 'privacy' ? `${c.privacy.title} | ${c.brand.name}` : page === 'doctor' ? `${c.profile.title} | ${c.brand.name}` : c.meta.title
  const description =
    page === 'privacy' ? c.privacy.description : page === 'doctor' ? c.profile.description : c.meta.description
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, page)]))
  languages['x-default'] = absoluteUrl('ps', page)
  const image = `${SITE_URL}/og.jpg`
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(locale, page), languages },
    openGraph: {
      type: 'website',
      url: absoluteUrl(locale, page),
      siteName: 'eTabeeb',
      title,
      description,
      locale: c.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => content[l].ogLocale),
      images: [{ url: image, width: 1200, height: 630, alt: c.brand.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    manifest: `${BASE_PATH}/manifest.webmanifest`,
    icons: {
      icon: [
        { url: `${BASE_PATH}/favicon.ico`, sizes: '32x32' },
        { url: `${BASE_PATH}/icon-192.png`, sizes: '192x192', type: 'image/png' },
      ],
      apple: `${BASE_PATH}/apple-touch-icon.png`,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
      : {}),
    formatDetection: { telephone: false },
  }
}

/** Structured data: the clinic, the physician and the FAQ for one language. */
export function jsonLd(locale: Locale): string {
  const c = content[locale]
  const url = absoluteUrl(locale)
  const clinicId = `${SITE_URL}/#clinic`
  const graph = [
    {
      '@type': 'MedicalClinic',
      '@id': clinicId,
      name: 'Kozhak Specialist Clinic — eTabeeb',
      alternateName: ['ای طبیب', 'eTabeeb'],
      url: absoluteUrl('ps'),
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og.jpg`,
      telephone: `+${WHATSAPP_NUMBER}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'College Road, opposite Degree College',
        addressLocality: 'Chaman',
        addressRegion: 'Balochistan',
        addressCountry: 'PK',
      },
      areaServed: [{ '@type': 'Country', name: 'Afghanistan' }, { '@type': 'Country', name: 'Pakistan' }],
      availableLanguage: ['ps', 'fa', 'ur', 'en'],
      medicalSpecialty: 'InternalMedicine',
      priceRange: '200 AFN / 700 PKR',
      isAcceptingNewPatients: true,
    },
    {
      '@type': 'Physician',
      '@id': `${SITE_URL}/#dr-jalaluddin`,
      name: 'Dr. Jalaluddin',
      url: absoluteUrl(locale, 'doctor'),
      image: `${SITE_URL}/landing/doctor.webp`,
      medicalSpecialty: 'InternalMedicine',
      hasCredential: ['MBBS', 'MD Internal Medicine'],
      worksFor: { '@id': clinicId },
      knowsLanguage: ['ps', 'fa', 'ur', 'en'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: locale,
      mainEntity: c.faq.items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ]
  // Escape "<" so the JSON can never close the script element.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

/** Structured data for the doctor profile page: the physician plus a breadcrumb trail. */
export function doctorJsonLd(locale: Locale): string {
  const c = content[locale]
  const graph = [
    {
      '@type': 'Physician',
      '@id': `${SITE_URL}/#dr-jalaluddin`,
      name: 'Dr. Jalaluddin',
      alternateName: c.doctor.name,
      description: c.profile.description,
      url: absoluteUrl(locale, 'doctor'),
      image: `${SITE_URL}/landing/doctor.webp`,
      medicalSpecialty: 'InternalMedicine',
      hasCredential: ['MBBS', 'MD Internal Medicine'],
      knowsLanguage: ['ps', 'fa', 'ur', 'en'],
      worksFor: { '@id': `${SITE_URL}/#clinic` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'College Road, opposite Degree College',
        addressLocality: 'Chaman',
        addressRegion: 'Balochistan',
        addressCountry: 'PK',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.brand.name, item: absoluteUrl(locale) },
        { '@type': 'ListItem', position: 2, name: c.profile.navLabel, item: absoluteUrl(locale, 'doctor') },
      ],
    },
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}
