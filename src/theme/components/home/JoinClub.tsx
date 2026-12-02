import { clsx } from 'clsx'
import { useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../Button'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'

/** The account invitation: core's sign-up is the shop's one way to join (it has no separate newsletter list). */
export const JoinClub = () => {
  const { t } = useStorefront()
  return (
    <section className={clsx(ui.container, ui.section)} aria-labelledby="club-title">
      <div className={styles.club}>
        <span className={styles.clubSun} aria-hidden="true" />
        <div className={styles.clubCopy}>
          <p className={styles.clubEyebrow}>{t('home.club.eyebrow')}</p>
          <h2 id="club-title" className={styles.clubTitle}>
            {t('home.club.title')}
          </h2>
          <p className={styles.clubBody}>{t('home.club.body')}</p>
          <div className={styles.clubActions}>
            <ButtonLink href="/register/" variant="primary">
              {t('home.club.action')}
            </ButtonLink>
            <ButtonLink href="/sign-in/" variant="secondary">
              {t('home.club.signIn')}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
