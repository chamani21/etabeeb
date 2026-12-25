import { DoctorPage } from '../../../components/public-site/DoctorPage'
import { content } from '../../../content/site'
import { doctorJsonLd, pageMetadata } from '../../../lib/seo'

export const metadata = pageMetadata('ps', 'doctor')

export default function Doctor() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: doctorJsonLd('ps') }} />
      <DoctorPage c={content.ps} />
    </>
  )
}
