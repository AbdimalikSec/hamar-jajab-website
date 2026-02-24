import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { ProgramsPreview } from "@/components/home/programs-preview"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { TeachersPreview } from "@/components/home/teachers-preview"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ProgramsPreview />
      <WhyChooseUs />
      <TeachersPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
