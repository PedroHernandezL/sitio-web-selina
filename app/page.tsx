import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { EducationSection } from "@/components/education-section"
import { LocationsSection } from "@/components/locations-section"
import { BlogPreviewSection } from "@/components/blog-preview-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <EducationSection />
      <LocationsSection />
      <BlogPreviewSection />
      <NewsletterSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
