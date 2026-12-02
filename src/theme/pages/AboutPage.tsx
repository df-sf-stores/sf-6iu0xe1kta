import { Link, useStorefront } from '@dripfunnel/storefront-core/theme'
import { Layout } from '../components/Layout'
import { page as styles } from '../components/styles/page'

export const AboutPage = () => {
  const { store, t } = useStorefront()
  const place = [store.address?.street, store.address?.city, store.address?.region, store.address?.postal].filter(Boolean).join(', ')
  const whatsapp = store.social.find((s) => s.network === 'whatsapp')
  return (
    <Layout>
      <section className={styles.split}>
        <div className={styles.page}>
          {/* The store's own words from its settings (name, tagline, description), each shown once; nothing copied into content/. */}
          <h1 className={styles.title}>{t('pages.about.title', { store: store.name })}</h1>
          {store.tagline ? <p className={styles.tagline}>{store.tagline}</p> : null}
          {store.description ? <p className={styles.lead}>{store.description}</p> : null}
          {place || store.contactPhone || store.contactEmail || whatsapp ? (
            <section className={styles.details} aria-labelledby="about-reach">
              <h2 id="about-reach" className={styles.term}>
                {t('pages.contact.title')}
              </h2>
              <dl className={styles.details}>
                {place ? (
                  <div className={styles.detail}>
                    <dt className={styles.term}>{t('pages.contact.visit')}</dt>
                    <dd className={styles.value}>{place}</dd>
                  </div>
                ) : null}
                {store.contactPhone ? (
                  <div className={styles.detail}>
                    <dt className={styles.term}>{t('pages.contact.phone')}</dt>
                    <dd className={styles.value}>{store.contactPhone}</dd>
                  </div>
                ) : null}
                {store.contactEmail ? (
                  <div className={styles.detail}>
                    <dt className={styles.term}>{t('pages.contact.email')}</dt>
                    <dd className={styles.value}>{store.contactEmail}</dd>
                  </div>
                ) : null}
              </dl>
              {whatsapp ? (
                <Link href={whatsapp.url} className={styles.action}>
                  {t('pages.about.whatsapp')}
                </Link>
              ) : null}
            </section>
          ) : null}
        </div>
        <div className={styles.picture} />
      </section>
    </Layout>
  )
}
