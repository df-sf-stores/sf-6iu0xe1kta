import { clsx } from 'clsx'
import { CircleCheck } from 'lucide-react'
import { FaqList, Link, useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../Button'
import { SectionHeading } from '../SectionHeading'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'

/** "Find your fit": how sizing works here, the ways to get measured, and the most asked questions. */
export const FitHelp = ({ bookHref }: { bookHref: string }) => {
  const { store, t } = useStorefront()
  const city = store.address?.city
  const points = [t('home.fit.point1'), t('home.fit.point2'), city ? t('home.fit.point3', { city }) : t('home.fit.point3Anywhere')]
  return (
    <section className={styles.fit} aria-labelledby="fit-title">
      <div className={clsx(ui.container, ui.section, styles.fitGrid)}>
        <div className={styles.fitCopy}>
          <SectionHeading id="fit-title" eyebrow={t('home.fit.eyebrow')} title={t('home.fit.title')} lead={t('home.fit.body')} />
          <ul className={styles.fitList}>
            {points.map((p) => (
              <li key={p} className={styles.fitItem}>
                <CircleCheck className={styles.fitTick} aria-hidden="true" strokeWidth={2} />
                {p}
              </li>
            ))}
          </ul>
          <div className={styles.howActions}>
            <ButtonLink href={bookHref} variant="primary">
              {t('home.hero.book')}
            </ButtonLink>
            <ButtonLink href="/help/" variant="secondary">
              {t('home.fit.help')}
            </ButtonLink>
          </div>
        </div>
        <div className={styles.faq}>
          <FaqList
            text={t('home.faq.body', { city: city ?? t('home.faq.yourCity') })}
            marker={
              <svg className={styles.faqChevron} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M6 9l6 6 6-6" />
              </svg>
            }
            classes={{ root: styles.faqRoot, groupTitle: styles.faqGroupTitle, items: styles.faqItems, item: styles.faqItem, question: styles.faqQuestion, answer: styles.faqAnswer, line: styles.faqLine, link: styles.faqLink }}
          />
          <Link href="/help/" className={styles.faqLink}>
            {t('home.faq.all')}
          </Link>
        </div>
      </div>
    </section>
  )
}
