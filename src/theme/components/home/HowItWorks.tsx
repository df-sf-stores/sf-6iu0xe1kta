import { clsx } from 'clsx'
import { Footprints, Hammer, ScanLine, Truck } from 'lucide-react'
import { ThemeImage, useStorefront } from '@dripfunnel/storefront-core/theme'
import { ButtonLink } from '../Button'
import { SectionHeading } from '../SectionHeading'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'
import motion from '../../styles/motion.module.css'

/** How a made-to-measure pair comes about, in four steps, on the deep navy band. */
export const HowItWorks = ({ bookHref }: { bookHref: string }) => {
  const { t } = useStorefront()
  const steps = [
    { key: 'scan', icon: ScanLine, title: t('home.how.scan.title'), body: t('home.how.scan.body') },
    { key: 'impression', icon: Footprints, title: t('home.how.impression.title'), body: t('home.how.impression.body') },
    { key: 'crafted', icon: Hammer, title: t('home.how.crafted.title'), body: t('home.how.crafted.body') },
    { key: 'delivered', icon: Truck, title: t('home.how.delivered.title'), body: t('home.how.delivered.body') },
  ]
  return (
    <section className={styles.how} aria-labelledby="how-title">
      <div className={clsx(ui.container, ui.section, styles.howGrid)}>
        <div className={styles.howPicture}>
          <ThemeImage src="craft-hands.webp" alt={t('home.how.alt')} ratio={0.8} sizes="(min-width: 1024px) 40vw, 1px" className={styles.howImage} />
        </div>
        <div className={styles.howBody}>
          <SectionHeading id="how-title" dark eyebrow={t('home.how.eyebrow')} title={t('home.how.title')} lead={t('home.how.lead')} />
          <ol className={styles.steps}>
            {steps.map(({ key, icon: Icon, title, body }, i) => (
              <li key={key} className={clsx(styles.step, motion.reveal)}>
                <div className={styles.stepTop}>
                  <span className={styles.stepIcon}>
                    <Icon className={ui.icon} aria-hidden="true" strokeWidth={1.75} />
                  </span>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {i + 1}
                  </span>
                </div>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepBody}>{body}</p>
              </li>
            ))}
          </ol>
          <div className={styles.howActions}>
            <ButtonLink href={bookHref} variant="sun">
              {t('home.hero.book')}
            </ButtonLink>
            <ButtonLink href="/about/" variant="light">
              {t('home.how.story')}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
