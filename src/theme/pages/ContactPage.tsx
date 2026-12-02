import { Mail, MapPin, Phone } from 'lucide-react'
import { Link, useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../components/Button'
import { Layout } from '../components/Layout'
import { WhatsAppIcon } from '../components/Icons'
import { EnquiryForm } from '../components/interactive/EnquiryForm'
import { contact as styles } from '../components/styles/contact'
import { page } from '../components/styles/page'

/** Every way to reach the store, from Site settings, beside the enquiry form that "Book a foot scan" opens. */
export const ContactPage = () => {
  const { store, t } = useStorefront()
  const place = [store.address?.street, store.address?.city, store.address?.region, store.address?.postal].filter(Boolean).join(', ')
  const whatsapp = store.social.find((s) => s.network === 'whatsapp')?.url ?? null
  const others = store.social.filter((s) => s.network !== 'whatsapp')
  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.intro}>
          <h1 className={page.title}>{t('pages.contact.title')}</h1>
          <p className={page.lead}>{t('pages.contact.lead')}</p>
          <div className={styles.actions}>
            <ButtonLink href="#enquiry" variant="primary">
              {t('home.hero.book')}
            </ButtonLink>
          </div>

          <section className={styles.card} aria-labelledby="contact-details">
            <h2 id="contact-details" className={styles.cardTitle}>
              {t('pages.contact.details')}
            </h2>
            <dl className={styles.list}>
              {whatsapp ? (
                <div className={styles.item}>
                  <WhatsAppIcon className={styles.whatsappIcon} />
                  <div className={styles.itemBody}>
                    <dt className={page.term}>{t('pages.contact.whatsapp')}</dt>
                    <dd className={styles.value}>
                      <Link href={whatsapp} className={styles.valueLink}>
                        {store.contactPhone ?? t('pages.contact.whatsappAction')}
                      </Link>
                    </dd>
                  </div>
                </div>
              ) : null}
              {store.contactPhone ? (
                <div className={styles.item}>
                  <Phone className={styles.icon} aria-hidden="true" strokeWidth={1.75} />
                  <div className={styles.itemBody}>
                    <dt className={page.term}>{t('pages.contact.phone')}</dt>
                    <dd className={styles.value}>{store.contactPhone}</dd>
                  </div>
                </div>
              ) : null}
              {store.contactEmail ? (
                <div className={styles.item}>
                  <Mail className={styles.icon} aria-hidden="true" strokeWidth={1.75} />
                  <div className={styles.itemBody}>
                    <dt className={page.term}>{t('pages.contact.email')}</dt>
                    <dd className={styles.value}>{store.contactEmail}</dd>
                  </div>
                </div>
              ) : null}
              {place ? (
                <div className={styles.item}>
                  <MapPin className={styles.icon} aria-hidden="true" strokeWidth={1.75} />
                  <div className={styles.itemBody}>
                    <dt className={page.term}>{t('pages.contact.visit')}</dt>
                    <dd className={styles.value}>{place}</dd>
                  </div>
                </div>
              ) : null}
            </dl>
            {whatsapp ? (
              <div className={styles.actions}>
                <Link href={whatsapp} className={styles.whatsappAction}>
                  <WhatsAppIcon className="h-5 w-5 fill-current" />
                  {t('pages.contact.whatsappAction')}
                </Link>
              </div>
            ) : null}
            {others.length ? (
              <div className={styles.itemBody}>
                <p className={page.term}>{t('pages.contact.follow')}</p>
                <div className={styles.social}>
                  {others.map((s) => (
                    <Link key={s.network} href={s.url} className={styles.socialLink}>
                      {s.network}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        </div>

        <section id="enquiry" className={styles.formCard} aria-labelledby="enquiry-title">
          <h2 id="enquiry-title" className={styles.cardTitle}>
            {t('pages.contact.form.title')}
          </h2>
          <p className={page.lead}>{t('pages.contact.form.lead')}</p>
          <EnquiryForm whatsapp={whatsapp} />
        </section>
      </div>
    </Layout>
  )
}
