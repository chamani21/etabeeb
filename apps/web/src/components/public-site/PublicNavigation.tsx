'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import styles from './public-site.module.css'

interface NavLabels { how: string; doctor: string; purpose: string; faq: string; sections: string; open: string; close: string }

export function PublicNavigation({ nav }: { nav: NavLabels }) {
  const links = [
    { href: '#how-it-works', label: nav.how },
    { href: '#doctor', label: nav.doctor },
    { href: '#purpose', label: nav.purpose },
    { href: '#faq', label: nav.faq },
  ]
  const [open, setOpen] = useState(false)

  return (
    <div className={styles.mobileNav}>
      <button
        type="button"
        className={styles.menuButton}
        aria-label={open ? nav.close : nav.open}
        aria-expanded={open}
        aria-controls="public-mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
      </button>
      <nav
        className={styles.mobileMenu}
        id="public-mobile-menu"
        aria-label={nav.sections}
        hidden={!open}
      >
        {links.map(({ href, label }) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </div>
  )
}
