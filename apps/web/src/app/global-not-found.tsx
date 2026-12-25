import type { Metadata } from 'next'
import './globals.css'
import { notoNaskhArabic } from '../lib/fonts'
import { BASE_PATH, content, localePath, locales, whatsappUrl } from '../content/site'
import styles from '../components/public-site/public-site.module.css'

export const metadata: Metadata = {
  title: 'ای طبیب | eTabeeb — 404',
  robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
  const ps = content.ps
  return (
    <html lang="ps" dir="rtl" className={notoNaskhArabic.variable}>
      <body className="bg-surface text-on-surface font-sans antialiased">
        <div className={styles.site} dir="rtl">
          <main className={styles.privacyMain}>
            <article className={styles.privacyCard}>
              <h1>دا پاڼه ونه موندل شوه · Page not found</h1>
              <p className={styles.privacyLead}>
                کېدای شي لینک زوړ وي. سرپاڼې ته لاړ شئ یا په واټس‌اپ اړیکه ونیسئ.
              </p>
              <p>
                {locales.map((l) => (
                  <a key={l} href={`${BASE_PATH}${localePath(l)}`} lang={l} style={{ marginInlineEnd: 16 }}>
                    {content[l].languageName}
                  </a>
                ))}
              </p>
              <a className={styles.primaryButton} href={whatsappUrl(ps.wa.prefill)} target="_blank" rel="noopener noreferrer">
                {ps.wa.headerCta}
              </a>
            </article>
          </main>
        </div>
      </body>
    </html>
  )
}
