import { ArrowRight } from 'lucide-react'
import { Image, Link, ThemeImage, type CollectionCard } from '@dripfunnel/storefront-core/theme'
import { home as styles } from './styles/home'

/**
 * The theme's own picture for a collection the merchant hasn't given one, by the words in its name; the collection
 * itself, its name and its address always come from the catalogue.
 */
const fallbackPicture = (name: string) => {
  const n = name.toLowerCase()
  if (n.includes('diabet')) return 'category-diabetic.webp'
  if (n.includes('women') || n.includes('ladies')) return 'category-womens.webp'
  if (n.includes('men') || n.includes('gents')) return 'category-mens.webp'
  if (n.includes('arch') || n.includes('flat')) return 'category-arch-support.webp'
  if (n.includes('ortho') || n.includes('correct')) return 'category-orthopaedic.webp'
  if (n.includes('wedding') || n.includes('festive') || n.includes('bridal')) return 'category-wedding-festive.webp'
  return 'craft-hands.webp'
}

const sizes = '(min-width: 768px) 33vw, 50vw'

export const CategoryCard = ({ collection }: { collection: CollectionCard }) => (
  <Link href={collection.href} className={styles.category}>
    {collection.image ? (
      <Image image={collection.image} alt="" ratio={0.8} sizes={sizes} className={styles.categoryImage} />
    ) : (
      <ThemeImage src={fallbackPicture(collection.name)} alt="" ratio={0.8} sizes={sizes} className={styles.categoryImage} />
    )}
    <span className={styles.categoryShade} />
    <span className={styles.categoryCopy}>
      <span className={styles.categoryName}>{collection.name}</span>
      <span className={styles.categoryArrow} aria-hidden="true">
        <ArrowRight className="h-5 w-5" />
      </span>
    </span>
  </Link>
)
