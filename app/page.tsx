import { HeroSection } from "@/components/pages/hero-section"
import { SkillsSection } from "@/components/pages/skills-section"
import { ProjectsSection } from "@/components/pages/projects-section"
import { PackagesSection } from "@/components/pages/packages-section"
import { ShowcaseSection } from "@/components/pages/showcase-section"
import { CertificationsSection } from "@/components/pages/certifications-section"
import { ContactSection } from "@/components/pages/contact-section"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <PackagesSection />
      <ShowcaseSection />
      <CertificationsSection />
      <ContactSection />
    </div>
  )
}
