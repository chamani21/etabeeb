import { PublicLandingPage } from '../components/public-site/PublicLandingPage'
import { content, type Locale } from '../content/site'
import { jsonLd } from './seo'

export function LandingRoute({ locale }: { locale: Locale }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(locale) }} />
      <PublicLandingPage c={content[locale]} />
    </>
  )
}
