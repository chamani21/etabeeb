import { BASE_PATH, content, localePath, locales, type Locale, type Page } from '../../content/site'
import styles from './public-site.module.css'

export function LanguageSwitcher({ current, label, page = '' }: { current: Locale; label: string; page?: Page }) {
  return (
    <nav className={styles.langSwitch} aria-label={label}>
      {locales.map((l) => (
        <a
          key={l}
          href={`${BASE_PATH}${localePath(l, page)}`}
          hrefLang={l}
          lang={l}
          aria-current={l === current ? 'page' : undefined}
          className={l === current ? styles.langActive : undefined}
        >
          {content[l].languageName}
        </a>
      ))}
    </nav>
  )
}
