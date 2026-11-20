import { SkillHeroSection } from "@/components/product/skill/hero-section"
import { SkillHubDirectory } from "@/components/product/skill/skill-hub-directory"
import { CliTerminalGuide } from "@/components/product/skill/cli-terminal-guide"
import { RawEndpointsGuide } from "@/components/product/skill/raw-endpoints-guide"
import { FaqAccordionSection } from "@/components/product/skill/faq-accordion-section"

export default function SkillFullStackHubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-primary/20">
      <SkillHeroSection />
      <SkillHubDirectory />
      <CliTerminalGuide />
      <RawEndpointsGuide />
      <FaqAccordionSection />
    </div>
  )
}
