import { clsx } from 'clsx'
import { HeartPulse, House, Ruler, ScanLine } from 'lucide-react'
import { useStorefront } from '@dripfunnel/storefront-core/theme'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'

/** Four reasons to trust the shop, right under the banner; the home-visit city is the store's own address. */
export const TrustStrip = () => {
  const { store, t } = useStorefront()
  const city = store.address?.city
  const items = [
    { key: 'scan', icon: ScanLine, title: t('home.trust.scan.title'), body: t('home.trust.scan.body') },
    { key: 'custom', icon: Ruler, title: t('home.trust.custom.title'), body: t('home.trust.custom.body') },
    { key: 'diabetic', icon: HeartPulse, title: t('home.trust.diabetic.title'), body: t('home.trust.diabetic.body') },
    { key: 'visit', icon: House, title: city ? t('home.trust.visit.title', { city }) : t('home.trust.visit.titleAnywhere'), body: t('home.trust.visit.body') },
  ]
  return (
    <section className={styles.trust} aria-label={t('home.trust.label')}>
      <ul className={clsx(ui.container, styles.trustList)}>
        {items.map(({ key, icon: Icon, title, body }) => (
          <li key={key} className={styles.trustItem}>
            <span className={styles.trustIcon}>
              <Icon className={ui.icon} aria-hidden="true" strokeWidth={1.75} />
            </span>
            <div>
              <p className={styles.trustTitle}>{title}</p>
              <p className={styles.trustBody}>{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
