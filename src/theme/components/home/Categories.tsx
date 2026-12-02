import { clsx } from 'clsx'
import { ArrowRight } from 'lucide-react'
import { useStorefront, type CollectionCard } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../Button'
import { CategoryCard } from '../CategoryCard'
import { Retry } from '../interactive/Retry'
import { SectionHeading } from '../SectionHeading'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'
import motion from '../../styles/motion.module.css'

/** "Shop by category": every collection from the catalogue as a picture card; six placeholders hold the space while they load. */
export const Categories = ({ collections, status, retry }: { collections: readonly CollectionCard[]; status: 'error' | 'idle' | 'loading' | 'ready'; retry: () => void }) => {
  const { t } = useStorefront()
  if (status === 'ready' && !collections.length) return null
  return (
    <section className={clsx(ui.container, ui.section)} aria-labelledby="categories-title">
      <SectionHeading
        id="categories-title"
        eyebrow={t('home.categories.eyebrow')}
        title={t('home.categories.title')}
        lead={t('home.categories.lead')}
        action={
          <ButtonLink href="/collections/all/" variant="secondary">
            {t('home.categories.all')} <ArrowRight className={ui.iconSmall} aria-hidden="true" />
          </ButtonLink>
        }
      />
      {status === 'error' ? (
        <div className={styles.state} role="alert">
          <p className={styles.stateText}>{t('home.categories.failed')}</p>
          <Retry label={t('home.retry')} onRetry={retry} />
        </div>
      ) : (
        <ul className={styles.categories} aria-busy={status !== 'ready' || undefined}>
          {status === 'ready'
            ? collections.map((c) => (
                <li key={c.id} className={motion.reveal}>
                  <CategoryCard collection={c} />
                </li>
              ))
            : [...Array(6).keys()].map((i) => (
                <li key={i}>
                  <span className={styles.categorySkeleton} />
                </li>
              ))}
        </ul>
      )}
    </section>
  )
}
