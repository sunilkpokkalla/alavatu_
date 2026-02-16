import { HeroSection } from '../components/HeroSection'
import { FeatureHighlights } from '../components/FeatureHighlights'
import { AnalyticsSection } from '../components/AnalyticsSection'
import { TestimonialSection } from '../components/TestimonialSection'
import { FAQSection } from '../components/FAQSection'
import { CTASection } from '../components/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureHighlights />
      <AnalyticsSection />
      <TestimonialSection />
      <FAQSection />
      <CTASection />
    </>
  )
}
