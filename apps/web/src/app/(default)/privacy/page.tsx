import { PrivacyPage } from '../../../components/public-site/PrivacyPage'
import { content } from '../../../content/site'
import { pageMetadata } from '../../../lib/seo'

export const metadata = pageMetadata('ps', 'privacy')

export default function Privacy() {
  return <PrivacyPage c={content.ps} />
}
