import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/home/hero"
import { ProblemSection } from "@/components/home/problem-section"
import { SolutionSection } from "@/components/home/solution-section"
import { ServicesPreview } from "@/components/home/services-preview"
import { SocialProof } from "@/components/home/social-proof"
import { Differentiation } from "@/components/home/differentiation"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <main className="relative">
      <Navigation />
      {/* 1. Hero - Attention & Value Proposition */}
      <Hero />
      {/* 2. Problem - Build Trust by Understanding Pain Points */}
      <ProblemSection />
      {/* 3. Solution - Simple 3-Step System */}
      <SolutionSection />
      {/* 4. Services - Clear Positioning (Only Growth Services) */}
      <ServicesPreview />
      {/* 5. Social Proof - Testimonials & Results */}
      <SocialProof />
      {/* 6. Differentiation - Why Us (Dental-Only Niche) */}
      <Differentiation />
      {/* 7. CTA - Drive Action */}
      <CTASection />
      <Footer />
    </main>
  )
}
