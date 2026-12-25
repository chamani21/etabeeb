import Image from 'next/image'
import { ArrowLeft, ArrowRight, BadgeCheck, Languages, MapPin, MessageCircle, ShieldAlert, Stethoscope } from 'lucide-react'
import { LanguageSwitcher } from './LanguageSwitcher'
import styles from './public-site.module.css'
import { BASE_PATH, WHATSAPP_DISPLAY, localePath, whatsappUrl, type SiteContent } from '../../content/site'

export function DoctorPage({ c }: { c: SiteContent }) {
  const Back = c.dir === 'rtl' ? ArrowRight : ArrowLeft
  const wa = whatsappUrl(c.wa.prefill)
  return (
    <div className={styles.site} dir={c.dir} lang={c.locale}>
      <main className={styles.privacyMain}>
        <div className={styles.privacyTop}>
          <a href={`${BASE_PATH}${localePath(c.locale)}`} className={styles.secondaryButton}>
            <Back aria-hidden="true" size={18} /> {c.privacy.back}
          </a>
          <LanguageSwitcher current={c.locale} label={c.nav.languages} page="doctor" />
        </div>

        <nav aria-label="breadcrumb" className={styles.breadcrumb}>
          <a href={`${BASE_PATH}${localePath(c.locale)}`}>{c.brand.name}</a>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{c.profile.navLabel}</span>
        </nav>

        <article className={styles.privacyCard}>
          <div className={styles.profileHead}>
            <Image
              src={`${BASE_PATH}/landing/doctor.webp`}
              alt={c.doctor.alt}
              width={800}
              height={1000}
              priority
              sizes="(max-width: 700px) 70vw, 260px"
              className={styles.profilePhoto}
            />
            <div>
              <h1>{c.profile.title}</h1>
              <p className={styles.privacyLead}>{c.profile.lead}</p>
              <p className={styles.credentials}>
                {c.doctor.credentials.map((cred) => <span key={cred}>{cred}</span>)}
              </p>
            </div>
          </div>

          <section>
            <h2><Languages aria-hidden="true" size={20} /> {c.profile.languagesTitle}</h2>
            <p>{c.profile.languages}</p>
          </section>

          <section>
            <h2><Stethoscope aria-hidden="true" size={20} /> {c.profile.helpsTitle}</h2>
            <ul className={styles.profileList}>
              {c.doctor.topics.map((t) => <li key={t}><BadgeCheck aria-hidden="true" size={17} /> {t}</li>)}
            </ul>
          </section>

          <section className={styles.profileWarn}>
            <h2><ShieldAlert aria-hidden="true" size={20} /> {c.profile.inPersonTitle}</h2>
            <ul>{c.profile.inPerson.map((t) => <li key={t}>{t}</li>)}</ul>
            <p>{c.emergency.body}</p>
          </section>

          <section>
            <h2><MapPin aria-hidden="true" size={20} /> {c.profile.clinicTitle}</h2>
            <p>{c.doctor.clinic} — {c.footer.address}</p>
            <p>{c.fee.eyebrow}: {c.fee.amount} ({c.fee.alternate})</p>
            <p><bdi dir="ltr">{WHATSAPP_DISPLAY}</bdi></p>
          </section>

          <a className={styles.primaryButton} href={wa} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" size={19} /> {c.profile.cta}
          </a>
        </article>
      </main>
    </div>
  )
}
