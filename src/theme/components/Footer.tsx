import { ChevronDown, Lock, Mail, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react'
import { ConsentSettingsButton, Link, PoweredBy, StoreLogo, ThemeImage, useStorefront, type MenuItem } from '@dripfunnel/storefront-core/theme'
import { WhatsAppIcon } from './Icons'
import { footer as styles } from './styles/footer'
import { ui } from './styles/ui'

type FooterLink = { href: string; label: string }

/** A column of links: a heading and list on wide screens, a fold-out section on phones. */
const Column = ({ title, links }: { title: string; links: readonly FooterLink[] }) => (
  <div className={styles.column}>
    <h2 className={styles.heading}>{title}</h2>
    {links.map((l) => (
      <Link key={l.href} href={l.href} className={styles.link}>
        {l.label}
      </Link>
    ))}
  </div>
)

const Fold = ({ title, links }: { title: string; links: readonly FooterLink[] }) => (
  <details className={styles.accordion}>
    <summary className={styles.summary}>
      {title}
      <ChevronDown className={styles.summaryIcon} aria-hidden="true" />
    </summary>
    <div className={styles.foldBody}>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={styles.link}>
          {l.label}
        </Link>
      ))}
    </div>
  </details>
)

export const Footer = ({ menu, whatsapp }: { menu: readonly MenuItem[]; whatsapp: string | null }) => {
  const { store, t, poweredBy } = useStorefront()
  const place = [store.address?.street, store.address?.city, store.address?.region, store.address?.postal].filter(Boolean).join(', ')
  const groups: { title: string; links: FooterLink[] }[] = [
    {
      title: t('common.footer.shop'),
      links: [{ href: '/collections/all/', label: t('common.footer.all') }, ...menu.map((item) => ({ href: item.href, label: item.label })), { href: '/account/wishlist/', label: t('common.tools.wishlist') }, { href: '/cart/', label: t('common.tools.cart') }],
    },
    {
      title: t('common.footer.help'),
      links: [
        { href: '/about/', label: t('common.nav.about') },
        { href: '/contact/', label: t('common.nav.contact') },
        { href: '/help/', label: t('common.footer.faq') },
        { href: '/account/orders/', label: t('common.footer.orders') },
        { href: '/policies/shipping/', label: t('common.footer.shipping') },
        { href: '/policies/returns/', label: t('common.footer.returns') },
      ],
    },
    {
      title: t('common.footer.legal'),
      links: [
        { href: '/policies/terms/', label: t('common.footer.terms') },
        { href: '/policies/privacy/', label: t('common.footer.privacy') },
        { href: '/policies/legal/', label: t('common.footer.notice') },
      ],
    },
  ]
  return (
    <footer className={styles.footer}>
      <div className={styles.cta}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaCopy}>
            <h2 className={styles.ctaTitle}>{t('common.footer.ctaTitle')}</h2>
            <p className={styles.ctaBody}>{t('common.footer.ctaBody')}</p>
          </div>
          <div className={styles.ctaActions}>
            {whatsapp ? (
              <Link href={whatsapp} className={ui.sun}>
                <WhatsAppIcon className="h-5 w-5 fill-current" />
                {t('common.footer.whatsapp')}
              </Link>
            ) : null}
            <Link href="/contact/" className={ui.light}>
              {t('common.nav.contact')}
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandBlock}>
            <Link href="/" className={styles.logoCard}>
              {store.logo ? <StoreLogo className={styles.logo} /> : <span className={styles.logoText}>{store.name}</span>}
            </Link>
            {store.tagline ? <p className={styles.tagline}>{store.tagline}</p> : null}
            {store.social.length ? (
              <div className={styles.baseTools}>
                {store.social
                  .filter((s) => s.network !== 'whatsapp')
                  .map((s) => (
                    <Link key={s.network} href={s.url} className={styles.link}>
                      <span className="capitalize">{s.network}</span>
                    </Link>
                  ))}
              </div>
            ) : null}
          </div>

          <div className={styles.columns}>
            {groups.map((g) => (
              <Column key={g.title} title={g.title} links={g.links} />
            ))}
          </div>
          <div className={styles.accordions}>
            {groups.map((g) => (
              <Fold key={g.title} title={g.title} links={g.links} />
            ))}
          </div>

          <div className={styles.column}>
            <h2 className={styles.heading}>{t('common.footer.reach')}</h2>
            <div className={styles.contact}>
              {whatsapp ? (
                <Link href={whatsapp} className={styles.contactButton}>
                  <WhatsAppIcon className="h-5 w-5 shrink-0 fill-sun" />
                  <span className={styles.contactText}>{t('common.footer.whatsapp')}</span>
                </Link>
              ) : null}
              {store.contactPhone ? (
                <p className={styles.address}>
                  <Phone className={styles.contactIcon} aria-hidden="true" />
                  <span className={styles.contactText}>{store.contactPhone}</span>
                </p>
              ) : null}
              {store.contactEmail ? (
                <p className={styles.address}>
                  <Mail className={styles.contactIcon} aria-hidden="true" />
                  <span className={styles.contactText}>{store.contactEmail}</span>
                </p>
              ) : null}
              {place ? (
                <address className={styles.address}>
                  <MapPin className={styles.contactIcon} aria-hidden="true" />
                  <span className={styles.contactText}>{place}</span>
                </address>
              ) : null}
            </div>
          </div>
        </div>

        <ul className={styles.trust} aria-label={t('common.footer.trustLabel')}>
          <li className={styles.trustItem}>
            <Lock className={styles.trustIcon} aria-hidden="true" /> {t('common.footer.trustSecure')}
          </li>
          <li className={styles.trustItem}>
            <Truck className={styles.trustIcon} aria-hidden="true" /> {t('common.footer.trustTrack')}
          </li>
          <li className={styles.trustItem}>
            <ShieldCheck className={styles.trustIcon} aria-hidden="true" /> {t('common.footer.trustMade')}
          </li>
        </ul>

      </div>

      {/* Footer bottom bar: inside the footer so it shares its background (bg-footer-bg) with no seam. */}
      <div className={styles.bar}>
        <div className={styles.baseInner}>
          {/* The year lives in content/en/common.json ("rights"): the theme rules forbid Date, and core gives no year. */}
          <p className={styles.copyright}>{t('common.footer.rights', { store: store.name })}</p>
          <div className={styles.baseEnd}>
            {/* Core's Cookie settings button: reopens the site's consent banner, and hides itself while no tracker runs. */}
            <ConsentSettingsButton t={t} className={styles.cookies} />
            <span className={styles.divider} aria-hidden="true" />
            {/* When the platform sets a "powered by" brand, its sealed line is required and stands in for the plain text. */}
            {poweredBy ? <PoweredBy brand={poweredBy} t={t} className={styles.poweredSealed} /> : <span className={styles.powered}>{t('common.footer.poweredBy')}</span>}
            {/* Core's Link is the only link a theme may render; it takes no target/rel/aria-label, so the logo's alt names the link. */}
            <Link href={t('common.footer.poweredUrl')} className={styles.brandLink}>
              <ThemeImage src="dripfunnel-white-logo.png" alt={t('common.footer.poweredLogo')} ratio={2077 / 369} sizes="104px" className={styles.brandLogo} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
