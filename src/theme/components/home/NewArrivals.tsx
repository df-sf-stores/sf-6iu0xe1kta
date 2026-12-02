import { clsx } from 'clsx'
import { ArrowRight } from 'lucide-react'
import { useProducts, useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../Button'
import { Retry } from '../interactive/Retry'
import { GridPlaceholder, ProductGrid } from '../ProductCard'
import { SectionHeading } from '../SectionHeading'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'

/** The catalogue's newest pairs: placeholders while they load, a retry if they fail, a line while there are none. */
export const NewArrivals = () => {
  const { t } = useStorefront()
  const newest = useProducts({ sort: 'newest', first: 8 })
  return (
    <section className={clsx(ui.container, ui.section)} aria-labelledby="new-title">
      <SectionHeading
        id="new-title"
        eyebrow={t('home.newest.eyebrow')}
        title={t('home.newest.title')}
        action={
          <ButtonLink href="/collections/all/?sort=newest" variant="secondary">
            {t('home.newest.all')} <ArrowRight className={ui.iconSmall} aria-hidden="true" />
          </ButtonLink>
        }
      />
      <div className={styles.rail}>
        {newest.status === 'error' ? (
          <div className={styles.state} role="alert">
            <p className={styles.stateText}>{t('home.newest.failed')}</p>
            <Retry label={t('home.retry')} onRetry={newest.retry} />
          </div>
        ) : newest.products.length ? (
          <ProductGrid products={newest.products} />
        ) : newest.status === 'ready' ? (
          <div className={styles.state}>
            <p className={styles.stateText}>{t('home.newest.empty')}</p>
          </div>
        ) : (
          <GridPlaceholder label={t('shop.listing.loading')} count={8} />
        )}
      </div>
    </section>
  )
}
