import { LandingRoute } from '../../lib/LandingRoute'
import { pageMetadata } from '../../lib/seo'

export const metadata = pageMetadata('ps')

export default function Home() {
  return <LandingRoute locale="ps" />
}
