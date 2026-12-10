import { HeroSection } from "@/components/pages/hero-section"
import { VelocityBanner } from "@/components/pages/velocity-banner"
import { SkillsSection } from "@/components/pages/skills-section"
import { PipelineSection } from "@/components/pages/pipeline-section"
import { ProjectsSection } from "@/components/pages/projects-section"
import { PackagesSection } from "@/components/pages/packages-section"
import { ShowcaseSection } from "@/components/pages/showcase-section"
import { ContentMadeSection } from "@/components/pages/content-made-section"
import { CertificationsSection } from "@/components/pages/certifications-section"
import { BlogSection } from "@/components/pages/blog-section"
import { NewsletterSection } from "@/components/pages/newsletter-section"
import {
  getAllSiteSections,
  type CertificationsSectionData,
  type ContentSectionData,
  type HeroSectionData,
  type NewsletterSectionData,
  type PackagesSectionData,
  type ProjectsSectionData,
  type ShowcaseSectionData,
  type SiteSectionRecord,
  type VelocitySectionData,
} from "@/lib/site-content"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const sections = await getAllSiteSections()
  const map = new Map(sections.map((s) => [s.id, s]))

  const isOn = (id: SiteSectionRecord["id"]) => map.get(id)?.enabled !== false
  const getSec = <T,>(id: SiteSectionRecord["id"]) =>
    map.get(id) as unknown as SiteSectionRecord<T> | undefined

  return (
    <div className="flex flex-col min-h-screen">
      {isOn("hero") && <HeroSection section={getSec<HeroSectionData>("hero")} />}
      {isOn("velocity") && <VelocityBanner section={getSec<VelocitySectionData>("velocity")} />}
      {isOn("skills") && <SkillsSection />}
      {isOn("pipeline") && <PipelineSection />}
      {isOn("projects") && <ProjectsSection section={getSec<ProjectsSectionData>("projects")} />}
      {isOn("packages") && <PackagesSection section={getSec<PackagesSectionData>("packages")} />}
      {isOn("showcase") && <ShowcaseSection section={getSec<ShowcaseSectionData>("showcase")} />}
      {isOn("content") && <ContentMadeSection section={getSec<ContentSectionData>("content")} />}
      {isOn("certifications") && (
        <CertificationsSection section={getSec<CertificationsSectionData>("certifications")} />
      )}
      <BlogSection />
      {isOn("newsletter") && (
        <NewsletterSection section={getSec<NewsletterSectionData>("newsletter")} />
      )}
    </div>
  )
}
