import BlogPreview from "@/components/blog-preview"
import Services from "@/components/features"
import Hero from "@/components/hero"
import ContactSection from "@/components/cta-contact"
import CVFeature from "@/components/cv-feature"
import Problems from "@/components/problems"
import Process from "@/components/process"
import FAQSection from "@/components/faq-section"

export default function Home() {
  return (
    <main>
      <Hero />
      <Problems />
      <Services />
      <Process />
      <CVFeature />
      <FAQSection />
      <BlogPreview />
      <ContactSection />
    </main>
  )
}
