import { clsx } from 'clsx'
import { ArrowRight } from 'lucide-react'
import { useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from './Button'
import { HeroSlides } from './interactive/HeroSlides'
import { home as styles } from './styles/home'
import { ui } from './styles/ui'
import hero from '../styles/hero.module.css'

/**
 * The home page's full-width banner over a slider of footwear photos (HeroSlides). Each photo is a CSS background
 * (hero.module.css) so a phone downloads only the portrait crops; the scrim keeps the words readable over them. The
 * eyebrow is the store's own tagline, up to its dash.
 */
export const HeroBanner = () => {
  const { store, t } = useStorefront()
  const motto = store.tagline?.split(' — ')[0]?.trim()
  return (
    <section className={clsx(styles.hero, hero.banner)} aria-labelledby="hero-title">
      <HeroSlides />
      <div className={clsx(styles.heroScrim, hero.scrim)} />
      <div className={clsx(ui.container, styles.heroInner)}>
        <div className={styles.heroCopy}>
          {motto ? <p className={ui.eyebrowOnDark}>{motto}</p> : null}
          <h1 id="hero-title" className={styles.heroTitle}>
            {t('home.hero.title')}
          </h1>
          <p className={styles.heroLead}>{t('home.hero.lead')}</p>
          <div className={styles.heroActions}>
            <ButtonLink href="/collections/all/" variant="sun">
              {t('home.hero.shop')} <ArrowRight className={ui.iconSmall} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
