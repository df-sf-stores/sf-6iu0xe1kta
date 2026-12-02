import { clsx } from 'clsx'
import { Activity, ArrowRight, Footprints, HeartPulse, MoveVertical } from 'lucide-react'
import { Link, useStorefront, type CollectionCard } from '@dripfunnel/storefront-core/theme'
import { SectionHeading } from '../SectionHeading'
import { home as styles } from '../styles/home'
import { ui } from '../styles/ui'
import motion from '../../styles/motion.module.css'

/** The first collection whose name holds one of the words, else the whole range. */
const collectionFor = (collections: readonly CollectionCard[], words: readonly string[]) =>
  collections.find((c) => words.some((w) => c.name.toLowerCase().includes(w)))?.href ?? '/collections/all/'

/** Shopping by the problem a shopper has, each need leading to the catalogue's collection for it. */
export const ShopByNeed = ({ collections }: { collections: readonly CollectionCard[] }) => {
  const { t } = useStorefront()
  const needs = [
    { key: 'diabetes', icon: HeartPulse, href: collectionFor(collections, ['diabet']), title: t('home.needs.diabetes.title'), body: t('home.needs.diabetes.body') },
    { key: 'flat', icon: Footprints, href: collectionFor(collections, ['arch', 'flat']), title: t('home.needs.flat.title'), body: t('home.needs.flat.body') },
    { key: 'heel', icon: Activity, href: collectionFor(collections, ['arch', 'ortho']), title: t('home.needs.heel.title'), body: t('home.needs.heel.body') },
    { key: 'length', icon: MoveVertical, href: collectionFor(collections, ['ortho', 'correct', 'height']), title: t('home.needs.length.title'), body: t('home.needs.length.body') },
  ]
  return (
    <section className={clsx(ui.container, ui.section)} aria-labelledby="needs-title">
      <SectionHeading id="needs-title" eyebrow={t('home.needs.eyebrow')} title={t('home.needs.title')} lead={t('home.needs.lead')} />
      <ul className={styles.needs}>
        {needs.map(({ key, icon: Icon, href, title, body }) => (
          <li key={key} className={motion.reveal}>
            <Link href={href} className={styles.need}>
              <span className={styles.needIcon}>
                <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} />
              </span>
              <span className={styles.needTitle}>{title}</span>
              <span className={styles.needBody}>{body}</span>
              <span className={styles.needMore}>
                {t('home.needs.shop')} <ArrowRight className={ui.iconSmall} aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
