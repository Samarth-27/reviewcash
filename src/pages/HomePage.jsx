import { HeroSection, HowItWorksSection, FeaturedProductsSection, TrustSection } from '../components/home/HomeSections'
import Footer from '../components/layout/Footer'

export default function HomePage({ navigate, onProductSelect }) {
  return (
    <>
      <HeroSection navigate={navigate} />
      <HowItWorksSection />
      <FeaturedProductsSection navigate={navigate} onProductSelect={onProductSelect} />
      <TrustSection />
      <Footer navigate={navigate} />
    </>
  )
}
