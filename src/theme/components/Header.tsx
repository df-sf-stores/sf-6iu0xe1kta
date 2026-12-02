import { clsx } from 'clsx'
import { ArrowRight, Heart, House, Package, ShoppingBag, User } from 'lucide-react'
import { Link, SearchField, StoreLogo, ThemeImage, useCart, useStorefront, useWishlist, type CollectionCard, type MenuItem } from '@dripfunnel/storefront-core/theme'
import { WhatsAppIcon } from './Icons'
import { MobileMenu } from './interactive/MobileMenu'
import { NavItem } from './interactive/NavItem'
import { SearchToggle } from './interactive/SearchToggle'
import { header as styles } from './styles/header'
import { layout } from './styles/layout'
import { ui } from './styles/ui'
import motion from '../styles/motion.module.css'

/** The strip above the header: home visits in the store's own city. */
const Announcement = ({ city }: { city: string | null }) => {
  const { t } = useStorefront()
  return (
    <div className={styles.announce}>
      <div className={styles.announceInner}>
        <p className={styles.announceText}>
          <House className={styles.announceIcon} aria-hidden="true" strokeWidth={1.75} />
          {city ? t('common.announce.visit', { city }) : t('common.announce.visitAnywhere')}
        </p>
      </div>
    </div>
  )
}

/** "Shop"'s mega menu: every collection from the catalogue, and a card for the made-to-measure service. */
const ShopPanel = ({ collections, bookHref }: { collections: readonly CollectionCard[]; bookHref: string }) => {
  const { t } = useStorefront()
  return (
    <div className={styles.megaGrid}>
      <div>
        <p className={styles.megaHeading}>{t('common.nav.categories')}</p>
        <ul className={styles.megaList}>
          {collections.map((c) => (
            <li key={c.id}>
              <Link href={c.href} className={styles.megaLink}>
                <span className={styles.megaDot} aria-hidden="true" />
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/collections/all/" className={styles.megaAll}>
          {t('common.nav.shopAll')} <ArrowRight className={ui.iconSmall} aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.promo}>
        <ThemeImage src="craft-hands.webp" alt="" ratio={0.8} sizes="320px" className={styles.promoImage} />
        <div className={styles.promoShade} />
        <div className={styles.promoCopy}>
          <p className={styles.promoTitle}>{t('common.nav.promoTitle')}</p>
          <Link href={bookHref} className={ui.sun}>
            {t('common.nav.promoAction')}
          </Link>
        </div>
      </div>
    </div>
  )
}

export const Header = ({ collections, menu, whatsapp }: { collections: readonly CollectionCard[]; menu: readonly MenuItem[]; whatsapp: string | null }) => {
  const { store, t } = useStorefront()
  const { count } = useCart()
  const { count: wished } = useWishlist()
  const city = store.address?.city ?? null
  const bookHref = '/contact/#enquiry'
  return (
    <>
      <Link href="#main" className={layout.skip}>
        {t('common.nav.skip')}
      </Link>
      <Announcement city={city} />
      <header className={clsx(styles.header, motion.header)}>
        <div className={styles.bar}>
          <MobileMenu label={t('common.nav.menu')} close={t('common.nav.close')} title={t('common.nav.menu')}>
            <nav aria-label={t('common.nav.label')}>
              <p className={styles.drawerSection}>{t('common.nav.shop')}</p>
              <ul className={styles.drawerList}>
                <li>
                  <Link href="/collections/all/" className={styles.drawerLink}>
                    {t('common.nav.shopAll')} <ArrowRight className={styles.drawerLinkIcon} aria-hidden="true" />
                  </Link>
                </li>
                {collections.map((c) => (
                  <li key={c.id}>
                    <Link href={c.href} className={styles.drawerLink}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className={styles.drawerSection}>{t('common.nav.explore')}</p>
              <ul className={styles.drawerList}>
                <li>
                  <Link href="/about/" className={styles.drawerLink}>
                    {t('common.nav.about')}
                  </Link>
                </li>
                <li>
                  <Link href="/help/" className={styles.drawerLink}>
                    {t('common.footer.faq')}
                  </Link>
                </li>
                <li>
                  <Link href="/contact/" className={styles.drawerLink}>
                    {t('common.nav.contact')}
                  </Link>
                </li>
              </ul>
              <p className={styles.drawerSection}>{t('common.nav.yours')}</p>
              <ul className={styles.drawerList}>
                <li>
                  <Link href="/account/" className={styles.drawerLink}>
                    {t('common.tools.account')} <User className={styles.drawerLinkIcon} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/account/wishlist/" className={styles.drawerLink}>
                    {wished > 0 ? t('common.tools.wishlistCount', { count: wished }) : t('common.tools.wishlist')} <Heart className={styles.drawerLinkIcon} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/account/orders/" className={styles.drawerLink}>
                    {t('common.footer.orders')} <Package className={styles.drawerLinkIcon} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
            {whatsapp ? (
              <div className={styles.drawerContact}>
                <Link href={whatsapp} className={ui.primary}>
                  <WhatsAppIcon className="h-5 w-5 fill-current" />
                  {t('common.footer.whatsapp')}
                </Link>
              </div>
            ) : null}
          </MobileMenu>

          <Link href="/" className={styles.brand}>
            <span className={motion.logo}>{store.logo ? <StoreLogo className={styles.logo} /> : <span className={styles.logoText}>{store.name}</span>}</span>
          </Link>

          <nav className={styles.nav} aria-label={t('common.nav.label')}>
            <NavItem label={t('common.nav.shop')} href="/collections/all/" wide toggleLabel={t('common.nav.submenu', { item: t('common.nav.shop') })} panel={collections.length ? <ShopPanel collections={collections} bookHref={bookHref} /> : undefined} />
            {menu.map((item) => (
              <NavItem
                key={item.id}
                label={item.label}
                href={item.href}
                toggleLabel={t('common.nav.submenu', { item: item.label })}
                panel={
                  item.children.length ? (
                    <>
                      {item.children.map((child) => (
                        <Link key={child.id} href={child.href} className={styles.subLink}>
                          {child.label}
                        </Link>
                      ))}
                    </>
                  ) : undefined
                }
              />
            ))}
            <NavItem label={t('common.nav.about')} href="/about/" />
            <NavItem label={t('common.nav.contact')} href="/contact/" />
          </nav>

          <div className={styles.tools}>
            <SearchToggle label={t('common.tools.search')} close={t('common.tools.searchClose')}>
              <SearchField label={t('common.tools.search')} placeholder={t('common.tools.searchPrompt')} button={t('common.tools.search')} value="" suggest={4} className={layout.search} />
            </SearchToggle>
            <Link href="/account/" className={styles.toolWide}>
              <User className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} />
              <span className={styles.srOnly}>{t('common.tools.account')}</span>
            </Link>
            <Link href="/account/wishlist/" className={styles.toolWide}>
              <Heart className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} />
              <span className={styles.srOnly}>{wished > 0 ? t('common.tools.wishlistCount', { count: wished }) : t('common.tools.wishlist')}</span>
              {wished > 0 ? (
                <span className={styles.count} aria-hidden="true">
                  {wished}
                </span>
              ) : null}
            </Link>
            <Link href="/cart/" className={styles.tool}>
              <ShoppingBag className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} />
              <span className={styles.srOnly}>{count > 0 ? t('common.tools.cartCount', { count }) : t('common.tools.cart')}</span>
              {count > 0 ? (
                <span className={styles.count} aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
