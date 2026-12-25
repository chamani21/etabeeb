import Image from 'next/image'
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Brain,
  ClipboardCheck,
  ClipboardList,
  Droplets,
  HeartPulse,
  LogIn,
  MapPin,
  MessageCircle,
  ShieldAlert,
  Stethoscope,
  UserRound,
  Wind,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PublicNavigation } from './PublicNavigation'
import { ConsultationJourney } from './ConsultationJourney'
import { LanguageSwitcher } from './LanguageSwitcher'
import styles from './public-site.module.css'
import {
  APP_LOGIN_URL,
  BASE_PATH,
  WHATSAPP_DISPLAY,
  localePath,
  whatsappUrl,
  type SiteContent,
} from '../../content/site'

const topicIcons: LucideIcon[] = [HeartPulse, Activity, Droplets, Wind, Brain, ClipboardList]

function WhatsAppLink({
  children,
  className,
  label,
  href,
}: {
  children: React.ReactNode
  className: string | undefined
  label?: string
  href: string
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  )
}

export function PublicLandingPage({ c }: { c: SiteContent }) {
  const wa = whatsappUrl(c.wa.prefill)
  const Chevron = c.dir === 'rtl' ? ArrowLeft : ArrowRight

  return (
    <div className={styles.site} dir={c.dir} lang={c.locale}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#home" aria-label={c.brand.homeLabel}>
            <Image
              src={`${BASE_PATH}/landing/etabeeb-logo.webp`}
              alt={c.brand.logoAlt}
              width={256}
              height={256}
              priority
              sizes="56px"
              className={styles.brandLogo}
            />
            <span className={styles.brandText}>
              <strong>{c.brand.name}</strong>
              <span>{c.brand.tagline}</span>
            </span>
          </a>

          <nav className={styles.desktopNav} aria-label={c.nav.main}>
            <a href="#how-it-works">{c.nav.how}</a>
            <a href="#doctor">{c.nav.doctor}</a>
            <a href="#purpose">{c.nav.purpose}</a>
            <a href="#faq">{c.nav.faq}</a>
          </nav>

          <div className={styles.headerActions}>
            <LanguageSwitcher current={c.locale} label={c.nav.languages} />
            <WhatsAppLink href={wa} className={styles.headerCta} label={c.wa.headerLabel}>
              <MessageCircle aria-hidden="true" size={19} />
              <span>{c.wa.headerCta}</span>
            </WhatsAppLink>
            <PublicNavigation nav={c.nav} />
          </div>
        </div>
      </header>

      <div className={styles.mobileLang}>
        <LanguageSwitcher current={c.locale} label={c.nav.languages} />
      </div>

      <main className={styles.main} id="home">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {c.hero.eyebrow}
            </span>
            <h1 id="hero-title">{c.hero.title}</h1>
            <p className={styles.heroDescription}>{c.hero.description}</p>
            <div className={styles.heroActions}>
              <WhatsAppLink href={wa} className={styles.primaryButton}>
                <MessageCircle aria-hidden="true" size={20} />
                {c.wa.heroCta}
              </WhatsAppLink>
              <a className={styles.secondaryButton} href="#how-it-works">
                <ArrowDown aria-hidden="true" size={18} />
                {c.hero.secondary}
              </a>
            </div>
            <p className={styles.heroHint}>
              <BadgeCheck aria-hidden="true" size={17} />
              {c.hero.hint}
            </p>
            <div className={styles.heroLocation}>
              <MapPin aria-hidden="true" size={18} />
              <span>{c.hero.location}</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.videoCard}>
              <Image
                src={`${BASE_PATH}/landing/doctor.webp`}
                alt={c.hero.portraitAlt}
                width={800}
                height={1000}
                priority
                sizes="(max-width: 700px) 92vw, (max-width: 1100px) 48vw, 500px"
                className={styles.heroPortrait}
              />
              <div className={styles.videoTopline}>
                <span className={styles.mockupTag}>{c.hero.mockupTag}</span>
                <span className={styles.callPlatform}>{c.hero.platform}</span>
              </div>
              <div className={styles.doctorCaption}>
                <span className={styles.captionDot} aria-hidden="true" />
                <span>
                  <strong>{c.hero.doctorName}</strong>
                  <small>{c.hero.clinicShort}</small>
                </span>
              </div>
              <div className={styles.patientTile} aria-label={c.hero.patientAria}>
                <span className={styles.patientAvatar} aria-hidden="true">
                  <UserRound size={25} />
                </span>
                <span>{c.hero.patient}</span>
              </div>
              <div className={styles.mockupControls} aria-hidden="true">
                <span><span className={styles.controlMic}>●</span></span>
                <span className={styles.endCall}>×</span>
                <span><span className={styles.controlVideo}>▣</span></span>
              </div>
            </div>
            <p className={styles.visualCaption}>{c.hero.caption}</p>
          </div>
        </section>

        <section className={styles.trustStrip} aria-label={c.trust.label}>
          <div><MessageCircle aria-hidden="true" /><span>{c.trust.items[0]}</span></div>
          <div><BadgeCheck aria-hidden="true" /><span>{c.trust.items[1]}</span></div>
          <div><Stethoscope aria-hidden="true" /><span>{c.trust.items[2]}</span></div>
        </section>

        <section className={styles.section} id="how-it-works" aria-labelledby="journey-title">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>{c.journey.eyebrow}</span>
            <h2 id="journey-title">{c.journey.title}</h2>
            <p>{c.journey.intro}</p>
          </div>
          <ConsultationJourney j={c.journey} brand={c.brand.name} tagline={c.brand.tagline} digits={c.digits} />
        </section>

        <section className={styles.section} id="prepare" aria-labelledby="prepare-title">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>{c.prepare.eyebrow}</span>
            <h2 id="prepare-title">{c.prepare.title}</h2>
            <p>{c.prepare.intro}</p>
          </div>
          <ol className={styles.prepareList}>
            {c.prepare.items.map((item) => (
              <li key={item}><ClipboardCheck aria-hidden="true" size={20} /><span>{item}</span></li>
            ))}
          </ol>
        </section>

        <section className={`${styles.section} ${styles.doctorSection}`} id="doctor" aria-labelledby="doctor-title">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>{c.doctor.eyebrow}</span>
            <h2 id="doctor-title">{c.doctor.title}</h2>
          </div>
          <div className={styles.doctorCard}>
            <div className={styles.doctorImageWrap}>
              <Image
                src={`${BASE_PATH}/landing/doctor.webp`}
                alt={c.doctor.alt}
                width={800}
                height={1000}
                sizes="(max-width: 700px) 78vw, 320px"
                className={styles.doctorPortrait}
              />
            </div>
            <div className={styles.doctorDetails}>
              <span className={styles.clinicLabel}>{c.doctor.clinic}</span>
              <h3>{c.doctor.name}</h3>
              <p className={styles.credentials}>
                {c.doctor.credentials.map((cred) => <span key={cred}>{cred}</span>)}
              </p>
              <p className={styles.doctorBio}>{c.doctor.bio}</p>
              <h4>{c.doctor.topicsTitle}</h4>
              <ul className={styles.topicList}>
                {c.doctor.topics.map((label, i) => {
                  const Icon = topicIcons[i] ?? Stethoscope
                  return <li key={label}><Icon aria-hidden="true" size={17} />{label}</li>
                })}
              </ul>
              <div className={styles.doctorActions}>
                <WhatsAppLink href={wa} className={styles.primaryButton}>
                  <MessageCircle aria-hidden="true" size={19} />
                  {c.wa.doctorCta}
                </WhatsAppLink>
                <a className={styles.secondaryButton} href={`${BASE_PATH}${localePath(c.locale, 'doctor')}`}>
                  {c.profile.navLabel}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.missionSection} id="purpose" aria-labelledby="purpose-title">
          <div className={styles.missionIcon}><HeartPulse aria-hidden="true" size={30} /></div>
          <div>
            <span className={styles.missionEyebrow}>{c.mission.eyebrow}</span>
            <h2 id="purpose-title">{c.mission.title}</h2>
            <p>{c.mission.body}</p>
            <span className={styles.missionSignature}>{c.mission.signature}</span>
          </div>
        </section>

        <section className={styles.feeSection} aria-labelledby="fee-title">
          <div className={styles.feeCard}>
            <div className={styles.feeIcon}><BadgeCheck aria-hidden="true" size={25} /></div>
            <span className={styles.eyebrow}>{c.fee.eyebrow}</span>
            <h2 id="fee-title">{c.fee.amount}</h2>
            <p className={styles.feeAlternate}>{c.fee.alternate}</p>
            <p className={styles.feeNote}>{c.fee.note}</p>
            <WhatsAppLink href={wa} className={styles.secondaryCta}>
              <MessageCircle aria-hidden="true" size={18} />
              {c.wa.feeCta}
            </WhatsAppLink>
          </div>
        </section>

        <section className={styles.section} id="faq" aria-labelledby="faq-title">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>{c.faq.eyebrow}</span>
            <h2 id="faq-title">{c.faq.title}</h2>
          </div>
          <div className={styles.faqList}>
            {c.faq.items.map(({ q, a }) => (
              <details className={styles.faqItem} key={q}>
                <summary>
                  <span>{q}</span>
                  <span className={styles.faqChevron} aria-hidden="true"><Chevron size={18} /></span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.emergency} aria-labelledby="emergency-title">
          <span className={styles.emergencyIcon}><ShieldAlert aria-hidden="true" size={24} /></span>
          <div>
            <h2 id="emergency-title">{c.emergency.title}</h2>
            <p>{c.emergency.body}</p>
          </div>
        </section>

        <section className={styles.lastCta} aria-labelledby="start-title">
          <span className={styles.lastCtaIcon}><MessageCircle aria-hidden="true" size={24} /></span>
          <h2 id="start-title">{c.last.title}</h2>
          <p>{c.last.body}</p>
          <WhatsAppLink href={wa} className={styles.primaryButton}>
            <MessageCircle aria-hidden="true" size={19} />
            {c.wa.lastCta}
          </WhatsAppLink>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Image
              src={`${BASE_PATH}/landing/etabeeb-logo.webp`}
              alt={c.brand.logoAlt}
              width={256}
              height={256}
              sizes="64px"
              className={styles.footerLogo}
            />
            <div>
              <strong>{c.brand.name}</strong>
              <span>{c.footer.tagline}</span>
            </div>
          </div>
          <div className={styles.footerContact}>
            <h2>{c.footer.contactTitle}</h2>
            <p><MapPin aria-hidden="true" size={18} /> {c.footer.address}</p>
            <WhatsAppLink href={wa} className={styles.footerPhone} label={`${c.footer.phoneLabel}, ${WHATSAPP_DISPLAY}`}>
              <MessageCircle aria-hidden="true" size={18} />
              <bdi dir="ltr">{WHATSAPP_DISPLAY}</bdi>
            </WhatsAppLink>
          </div>
          <nav className={styles.footerLinks} aria-label={c.footer.links}>
            <a href="#how-it-works">{c.nav.how}</a>
            <a href="#doctor">{c.nav.doctor}</a>
            <a href="#faq">{c.nav.faq}</a>
            <a href={`${BASE_PATH}${localePath(c.locale, 'doctor')}`}>{c.profile.navLabel}</a>
            <a href={`${BASE_PATH}${localePath(c.locale, 'privacy')}`}>{c.footer.privacy}</a>
            <a href={APP_LOGIN_URL} rel="nofollow">
              <LogIn aria-hidden="true" size={15} /> {c.footer.staff}
            </a>
          </nav>
        </div>
        <p className={styles.copyright}>{c.footer.copyright}</p>
      </footer>

      <WhatsAppLink href={wa} className={styles.mobileContact} label={c.wa.mobileCta}>
        <MessageCircle aria-hidden="true" size={21} />
        {c.wa.mobileCta}
      </WhatsAppLink>
    </div>
  )
}
