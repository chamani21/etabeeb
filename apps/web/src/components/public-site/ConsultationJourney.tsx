'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ClipboardList,
  FileText,
  MessageCircle,
  Paperclip,
  UserRound,
  Video,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import styles from './public-site.module.css'
import { fill, type SiteContent } from '../../content/site'

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

type Journey = SiteContent['journey']

const stepIcons: LucideIcon[] = [MessageCircle, Paperclip, BadgeCheck, CalendarCheck, Video, FileText]

function PhonePreview({ step, j, brand, tagline }: { step: number; j: Journey; brand: string; tagline: string }) {
  const selected = j.steps[step]!
  const Icon = stepIcons[step]!
  const t = j.chat

  return (
    <div className={styles.phoneShell} aria-label={fill(j.phoneAria, { p: selected.preview })}>
      <div className={styles.phoneSpeaker} aria-hidden="true" />
      <div className={styles.phoneScreen}>
        <div className={styles.phoneStatus}>
          <span>{j.phoneStatus}</span>
          <span dir="ltr">● ● ●</span>
        </div>
        <div className={styles.phoneHeader}>
          <span className={styles.phoneAvatar}><MessageCircle size={17} aria-hidden="true" /></span>
          <span><strong>{brand}</strong><small>{tagline}</small></span>
        </div>
        <div className={styles.phoneBody} key={step}>
          <span className={styles.phoneDate}>{j.phoneDate}</span>
          {step === 0 && (
            <>
              <div className={styles.chatBubble}>{t.hello}</div>
              <div className={`${styles.chatBubble} ${styles.chatReply}`}>{t.askName}</div>
              <div className={styles.chatBubble}>{t.name}</div>
            </>
          )}
          {step === 1 && (
            <>
              <div className={styles.chatReply}>{t.thanks}</div>
              <div className={styles.attachmentCard}><ClipboardList size={20} aria-hidden="true" /><span><strong>{t.report}</strong><small>{t.reportSub}</small></span></div>
              <div className={styles.attachmentCard}><FileText size={20} aria-hidden="true" /><span><strong>{t.oldRx}</strong><small>{t.oldRxSub}</small></span></div>
            </>
          )}
          {step === 2 && (
            <>
              <div className={styles.receiptCard}>
                <span><Icon size={21} aria-hidden="true" /> {t.feeLabel}</span>
                <strong>{t.feeAmount}</strong>
                <small>{t.feeAlt}</small>
              </div>
              <div className={`${styles.chatBubble} ${styles.chatReply}`}>{t.feeReply}</div>
              <div className={styles.confirmation}><Check size={17} aria-hidden="true" /> {t.feeConfirmed}</div>
            </>
          )}
          {step === 3 && (
            <>
              <div className={styles.appointmentCard}>
                <CalendarCheck size={25} aria-hidden="true" />
                <strong>{t.timeTitle}</strong>
                <span>{t.timeText}</span>
              </div>
              <div className={`${styles.chatBubble} ${styles.chatReply}`}>{t.timeReply}</div>
            </>
          )}
          {step === 4 && (
            <>
              <div className={styles.miniCall}>
                <Image
                  src={`${BASE_PATH}/landing/doctor.webp`}
                  alt={t.miniAlt}
                  width={1120}
                  height={1400}
                  sizes="160px"
                  className={styles.miniDoctor}
                />
                <span className={styles.miniPatient}><UserRound size={27} aria-hidden="true" /></span>
                <span className={styles.miniCallLabel}>{t.miniPlatform}</span>
              </div>
              <div className={styles.confirmation}><Video size={16} aria-hidden="true" /> {t.miniConfirm}</div>
            </>
          )}
          {step === 5 && (
            <>
              <div className={styles.prescriptionCard}>
                <span className={styles.prescriptionMark}><FileText size={22} aria-hidden="true" /></span>
                <span><strong>{t.rxTitle}</strong><small>{t.rxSub}</small></span>
                <Check size={18} aria-hidden="true" />
              </div>
              <div className={`${styles.chatBubble} ${styles.chatReply}`}>{t.rxReply}</div>
              <div className={styles.messageDelivery}><MessageCircle size={16} aria-hidden="true" /> {t.rxVia}</div>
            </>
          )}
        </div>
        <div className={styles.phoneFooter} aria-hidden="true"><span /><span /><span /></div>
      </div>
    </div>
  )
}

export function ConsultationJourney({ j, brand, tagline, digits }: { j: Journey; brand: string; tagline: string; digits: string[] }) {
  const [activeStep, setActiveStep] = useState(0)
  const steps = j.steps
  const current = steps[activeStep]!
  const CurrentIcon = stepIcons[activeStep]!
  const num = (n: number) => String(n).split('').map((d) => digits[Number(d)] ?? d).join('')

  const goTo = (index: number) => {
    setActiveStep(Math.min(steps.length - 1, Math.max(0, index)))
  }

  return (
    <div className={styles.journey}>
      <div className={styles.journeyTabs} role="group" aria-label={j.group}>
        {steps.map(({ title }, index) => (
          <button
            type="button"
            key={title}
            className={`${styles.stepTab} ${index === activeStep ? styles.stepTabActive : ''}`}
            aria-pressed={index === activeStep}
            aria-label={`${fill(j.step, { n: num(index + 1) })}: ${title}`}
            onClick={() => goTo(index)}
          >
            <span>{num(index + 1)}</span>
            <small>{title}</small>
          </button>
        ))}
      </div>

      <div className={styles.journeyContent}>
        <div className={styles.stepDescription} aria-live="polite" aria-atomic="true">
          <span className={styles.stepIcon}><CurrentIcon aria-hidden="true" size={25} /></span>
          <span className={styles.stepCount}>{fill(j.stepOf, { n: num(activeStep + 1), t: num(steps.length) })}</span>
          <h3>{current.title}</h3>
          <p>{current.summary}</p>
          <div className={styles.stepControls}>
            <button type="button" onClick={() => goTo(activeStep - 1)} disabled={activeStep === 0}>
              <ArrowRight aria-hidden="true" size={18} /> {j.prev}
            </button>
            <button type="button" onClick={() => goTo(activeStep + 1)} disabled={activeStep === steps.length - 1}>
              {j.next} <ArrowLeft aria-hidden="true" size={18} />
            </button>
          </div>
        </div>
        <div className={styles.previewColumn}>
          <span className={styles.previewLabel}>{j.previewLabel}</span>
          <PhonePreview step={activeStep} j={j} brand={brand} tagline={tagline} />
          <p className={styles.previewNote}>{j.previewNote}</p>
        </div>
      </div>
    </div>
  )
}
