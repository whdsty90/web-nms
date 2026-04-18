import { HeroSection } from '@/components/home/HeroSection'
import { TrustedBySection } from '@/components/home/TrustedBySection'
import { ServicesOverview } from '@/components/home/ServicesOverview'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { FeaturedPortfolio } from '@/components/home/FeaturedPortfolio'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { CTASection } from '@/components/home/CTASection'
import { LatestBlog } from '@/components/home/LatestBlog'

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedPortfolio />
      <TestimonialsSection />
      <CTASection />
      <LatestBlog />
    </>
  )
}
