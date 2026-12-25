import { ArrowLeft, ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { LanguageSwitcher } from './LanguageSwitcher'
import styles from './public-site.module.css'
import { BASE_PATH, localePath, whatsappUrl, type SiteContent } from '../../content/site'

export function PrivacyPage({ c }: { c: SiteContent }) {
  const Back = c.dir === 'rtl' ? ArrowRight : ArrowLeft
  return (
    <div className={styles.site} dir={c.dir} lang={c.locale}>
      <main className={styles.privacyMain}>
        <div className={styles.privacyTop}>
          <a href={`${BASE_PATH}${localePath(c.locale)}`} className={styles.secondaryButton}>
            <Back aria-hidden="true" size={18} /> {c.privacy.back}
          </a>
          <LanguageSwitcher current={c.locale} label={c.nav.languages} page="privacy" />
        </div>
        <article className={styles.privacyCard}>
          <span className={styles.missionIcon}><ShieldCheck aria-hidden="true" size={28} /></span>
          <h1>{c.privacy.title}</h1>
          <p className={styles.privacyLead}>{c.privacy.description}</p>
          {c.privacy.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.length > 1 ? (
                <ul>{s.p.map((p) => <li key={p}>{p}</li>)}</ul>
              ) : (
                <p>{s.p[0]}</p>
              )}
            </section>
          ))}
          <p className={styles.privacyUpdated}>{c.privacy.updated}</p>
          <a className={styles.primaryButton} href={whatsappUrl(c.wa.prefill)} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" size={19} /> {c.wa.headerCta}
          </a>
        </article>
      </main>
    </div>
  )
}
