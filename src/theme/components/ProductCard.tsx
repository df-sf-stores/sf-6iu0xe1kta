import { Image, Link, Price, ThemeImage, useStorefront, type ProductCard as Card } from '@dripfunnel/storefront-core/theme'
import { CardHeart } from './interactive/WishlistHeart'
import { Skeleton } from './Skeleton'
import { layout } from './styles/layout'
import { shop as styles } from './styles/shop'
import { ui } from './styles/ui'

/** A badge's colour from the tone the engine gives it; the words are always the engine's own. */
const badgeClass = (tone: string | null) => (tone === 'success' || tone === 'positive' ? ui.badgeTrust : tone === 'highlight' || tone === 'warning' || tone === 'sale' ? ui.badgeSun : ui.badgeNeutral)

/** `actions`: the wishlist heart and Shop now; off where the card's owner gives its own (the wishlist page). */
export const ProductCard = ({ product, sizes = '(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 360px) 50vw, 100vw', actions = true }: { product: Card; sizes?: string; actions?: boolean }) => {
  const { store, locale, t } = useStorefront()
  return (
    <article className={styles.card}>
      {actions ? <CardHeart productId={product.id} name={product.name} className={styles.cardHeart} onClassName={styles.cardHeartOn} noteClassName={styles.cardNote} /> : null}
      <Link href={product.href} className={styles.cardLink}>
        <div className={styles.cardPicture}>
          {product.photo ? (
            <Image image={product.photo} alt={product.photo.alt ?? product.name} ratio={1} sizes={sizes} className={styles.cardImage} />
          ) : (
            <>
              <ThemeImage src="image-placeholder.webp" alt="" ratio={1} sizes={sizes} className={styles.cardImage} />
              <span className={styles.noPicture}>{t('shop.card.noPicture')}</span>
            </>
          )}
          {product.badges.length ? (
            <span className={styles.badges}>
              {product.badges.slice(0, 2).map((b) => (
                <span key={b.label} className={badgeClass(b.tone)}>
                  {b.label}
                </span>
              ))}
            </span>
          ) : null}
          {product.stock.inStock ? null : <span className={styles.soldOut}>{t('shop.card.soldOut')}</span>}
        </div>
        <h3 className={styles.cardName}>{product.name}</h3>
      </Link>
      {product.price ? (
        <p className={styles.cardPrice}>
          <Price money={product.price} compareAt={product.compareAt} to={product.maxPrice} includesTax={store.pricesIncludeTax} locale={locale} t={t} className={styles.price} />
        </p>
      ) : null}
      {actions ? (
        <Link href={product.href} className={styles.cardShop}>
          {t('shop.card.shopNow')}
          <span className={layout.hidden}>: {product.name}</span>
        </Link>
      ) : null}
    </article>
  )
}

/** `placeholders`: that many skeleton cells after the products, while more load. */
export const ProductGrid = ({ products, wide = false, placeholders = 0 }: { products: readonly Card[]; wide?: boolean; placeholders?: number }) => (
  <ul className={wide ? styles.gridWide : styles.grid} aria-busy={placeholders > 0 || undefined}>
    {products.map((p) => (
      <li key={p.id} className={styles.cell}>
        <ProductCard product={p} />
      </li>
    ))}
    {[...Array(placeholders).keys()].map((i) => (
      <li key={i} className={styles.cell}>
        <Skeleton.Card />
      </li>
    ))}
  </ul>
)

/** The grid's shape while its products load, so nothing moves when they arrive. */
export const GridPlaceholder = ({ label, count, list = styles.grid, cell = styles.cell }: { label: string; count: number; list?: string; cell?: string }) => (
  <ul className={list} aria-busy="true" aria-label={label}>
    {[...Array(count).keys()].map((i) => (
      <li key={i} className={cell}>
        <Skeleton.Card />
      </li>
    ))}
  </ul>
)
