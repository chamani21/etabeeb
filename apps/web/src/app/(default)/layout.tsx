import '../globals.css'
import { notoNaskhArabic } from '../../lib/fonts'

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ps" dir="rtl" className={notoNaskhArabic.variable}>
      <body className="bg-surface text-on-surface font-sans antialiased">{children}</body>
    </html>
  )
}
