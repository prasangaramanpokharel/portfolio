import { HeroSection } from "@/components/pages/hero-section"
import { VelocityBanner } from "@/components/pages/velocity-banner"
import { SkillsSection } from "@/components/pages/skills-section"
import { ProjectsSection } from "@/components/pages/projects-section"
import { PackagesSection } from "@/components/pages/packages-section"
import { ShowcaseSection } from "@/components/pages/showcase-section"
import { ContentMadeSection } from "@/components/pages/content-made-section"
import { CertificationsSection } from "@/components/pages/certifications-section"
import { BlogSection } from "@/components/pages/blog-section"
import { NewsletterSection } from "@/components/pages/newsletter-section"
import { ContactSection } from "@/components/pages/contact-section"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <VelocityBanner />
      <SkillsSection />
      <ProjectsSection />
      <PackagesSection />
      <ShowcaseSection />
      <ContentMadeSection />
      <CertificationsSection />
      <BlogSection />
      <NewsletterSection />
      <ContactSection />
    </div>
  )
}
