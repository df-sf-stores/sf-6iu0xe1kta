import type { ReactNode } from 'react'
import { ConsentBanner, Link, PreviewBanner, useCollections, useMenu, useStorefront } from '@dripfunnel/storefront-core/theme'
import { Footer } from './Footer'
import { Header } from './Header'
import { WhatsAppIcon } from './Icons'
import { layout as styles } from './styles/layout'

/**
 * Every page's frame: the announcement bar, the sticky header, the footer and the floating WhatsApp button. Where the
 * button could cover a page's own actions on a phone, `chat` leaves it off: everywhere (false, the cart) or below
 * tablet width ('wide', a product page's full-width Add to cart).
 */
export const Layout = ({ children, chat = true }: { children: ReactNode; chat?: boolean | 'wide' }) => {
  const { store, t, mode } = useStorefront()
  // `first: 20` matches the home page's request, so both share one answer.
  const { collections: fetched, status } = useCollections({ first: 20 })
  const collections = status === 'ready' ? fetched : []
  const { items: menu } = useMenu()
  const whatsapp = store.social.find((s) => s.network === 'whatsapp')?.url ?? null
  return (
    <div className={styles.shell}>
      {mode === 'live' ? null : <PreviewBanner t={t} className={styles.preview} />}
      <Header collections={collections} menu={menu} whatsapp={whatsapp} />
      <main id="main" className={styles.main}>
        {children}
      </main>
      <Footer menu={menu.length ? menu : collections.map((c) => ({ id: c.id, label: c.name, href: c.href, children: [] }))} whatsapp={whatsapp} />
      {whatsapp && chat ? (
        <Link href={whatsapp} className={chat === 'wide' ? styles.whatsappWide : styles.whatsapp}>
          <WhatsAppIcon className={styles.whatsappIcon} />
          <span className={styles.hidden}>{t('common.footer.whatsapp')}</span>
        </Link>
      ) : null}
      <ConsentBanner t={t} className={styles.consent} />
    </div>
  )
}
