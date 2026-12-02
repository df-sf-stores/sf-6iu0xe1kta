import { useCollections } from '@dripfunnel/storefront-core/theme'
import { HeroBanner } from '../components/HeroBanner'
import { Categories } from '../components/home/Categories'
import { FitHelp } from '../components/home/FitHelp'
import { HowItWorks } from '../components/home/HowItWorks'
import { JoinClub } from '../components/home/JoinClub'
import { NewArrivals } from '../components/home/NewArrivals'
import { ShopByNeed } from '../components/home/ShopByNeed'
import { Spotlight } from '../components/home/Spotlight'
import { TrustStrip } from '../components/home/TrustStrip'
import { Layout } from '../components/Layout'

/**
 * The home page, top to bottom: banner, trust strip, categories, how a pair is made, new arrivals, shopping by need, a
 * pair in the spotlight, sizing help with questions, and the account invitation. Products, collections, prices, the
 * store's name, tagline and city all come from the store's data; testimonials are left out until the store
 * has reviews of its own to show.
 */
export const HomePage = () => {
  // `first: 20` matches the header's request, so both share one answer.
  const { collections, status, retry } = useCollections({ first: 20 })
  // Every "Book a foot scan" opens the enquiry form on the contact page.
  const bookHref = '/contact/#enquiry'
  return (
    <Layout>
      <HeroBanner />
      <TrustStrip />
      <Categories collections={collections} status={status} retry={retry} />
      <HowItWorks bookHref={bookHref} />
      <NewArrivals />
      <ShopByNeed collections={collections} />
      <Spotlight />
      <FitHelp bookHref={bookHref} />
      <JoinClub />
    </Layout>
  )
}
