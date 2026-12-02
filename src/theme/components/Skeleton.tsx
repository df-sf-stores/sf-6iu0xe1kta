import { shop as styles } from './styles/shop'

/** Loading shapes that match what arrives, so nothing moves when it does. */
export const Skeleton = {
  Card: () => (
    <div aria-hidden="true">
      <div className={styles.skeletonPicture} />
      <div className={styles.skeletonLine} />
      <div className={styles.skeletonShort} />
    </div>
  ),
  Tile: ({ className }: { className: string }) => <div aria-hidden="true" className={className} />,
}
