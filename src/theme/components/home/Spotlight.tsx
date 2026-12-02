import { clsx } from 'clsx'
import { ArrowRight, Check } from 'lucide-react'
import { Image, Price, ThemeImage, useProducts, useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../Button'
import { SectionHeading } from '../SectionHeading'
import { Skeleton } from '../Skeleton'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'

/**
 * One pair in the spotlight: the catalogue's first by recent sales, as the platform ranks them. The section says only
 * "in the spotlight", never how well it sells, and hides when there's nothing to show.
 */
export const Spotlight = () => {
  const { store, locale, t } = useStorefront()
  const picks = useProducts({ sort: 'best-selling', first: 1 })
  const product = picks.products[0]
  if (picks.status === 'error' || (picks.status === 'ready' && !product)) return null
  return (
    <section className={clsx(ui.container, ui.sectionTight)} aria-labelledby="spotlight-title">
      <SectionHeading id="spotlight-title" eyebrow={t('home.spotlight.eyebrow')} title={t('home.spotlight.title')} />
      {product ? (
        <article className={styles.spotlight}>
          <div className={styles.spotPicture}>
            {product.photo ? (
              <Image image={product.photo} alt={product.photo.alt ?? product.name} ratio={1} sizes="(min-width: 768px) 50vw, 100vw" className={styles.spotImage} />
            ) : (
              <ThemeImage src="image-placeholder.webp" alt="" ratio={1} sizes="(min-width: 768px) 50vw, 100vw" className={styles.spotImage} />
            )}
          </div>
          <div className={styles.spotCopy}>
            <h3 className={styles.spotName}>{product.name}</h3>
            {product.price ? <Price money={product.price} compareAt={product.compareAt} to={product.maxPrice} includesTax={store.pricesIncludeTax} locale={locale} t={t} className={styles.spotPrice} /> : null}
            <p className={ui.lead}>{t('home.spotlight.body')}</p>
            <ul className={styles.chips} aria-label={t('home.spotlight.builtIn')}>
              {[t('home.spotlight.arch'), t('home.spotlight.depth'), t('home.spotlight.relief')].map((label) => (
                <li key={label} className={styles.chip}>
                  <Check className={ui.iconSmall} aria-hidden="true" strokeWidth={2.5} />
                  {label}
                </li>
              ))}
            </ul>
            <div className={styles.spotActions}>
              <ButtonLink href={product.href} variant="primary">
                {t('home.spotlight.view')} <ArrowRight className={ui.iconSmall} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/collections/all/" variant="secondary">
                {t('home.spotlight.all')}
              </ButtonLink>
            </div>
          </div>
        </article>
      ) : (
        <div className={styles.spotlight} aria-busy="true" aria-label={t('shop.listing.loading')}>
          <Skeleton.Tile className={clsx(styles.spotPicture, 'animate-shimmer')} />
          <div className={styles.spotCopy}>
            <Skeleton.Tile className="block h-9 w-[70%] rounded-[8px] bg-soft animate-shimmer" />
            <Skeleton.Tile className="block h-6 w-[30%] rounded-[8px] bg-soft animate-shimmer" />
            <Skeleton.Tile className="block h-20 w-full rounded-[8px] bg-soft animate-shimmer" />
          </div>
        </div>
      )}
    </section>
  )
}
