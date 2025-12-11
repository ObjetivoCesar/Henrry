import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { ParallaxSection } from "@/components/parallax-section"
import { ReelsSlider } from "@/components/reels-slider"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ServicesSection } from "@/components/services-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <PhilosophySection />
      <ParallaxSection />
      <ReelsSlider />
      <TestimonialsSection />
      <ServicesSection />
      <CTASection />
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  )
}
