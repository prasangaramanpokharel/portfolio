import Link from "next/link"
import { ArrowUpRight, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 border-t border-border/40 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-primary/20 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-8 sm:p-12 md:p-16 text-center space-y-8 shadow-2xl shadow-primary/5">
          <div className="space-y-4 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              Collaboration & Inquiries
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              Let&apos;s build something{" "}
              <span className="bg-gradient-to-r from-primary via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                extraordinary
              </span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Available for full stack builds, product launches, AI integrations, payment gateway
              integrations, and high-performance backend systems. Share your vision, and I will
              respond with architecture, scope, and timeline.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 h-12 px-7 text-sm font-semibold">
              <Link href="/project">
                Start a Project
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="h-12 px-6 border-border/80 hover:bg-accent/60">
              <a
                href="https://t.me/webdeveloperEN"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <TelegramIcon className="w-4 h-4 text-sky-400" />
                <span>Telegram Message</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="h-12 px-6 border-border/80 hover:bg-accent/60">
              <a
                href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-500" />
                <span>LinkedIn</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="h-12 px-6 border-border/80 hover:bg-accent/60">
              <a
                href="https://gitlab.com/prasangapokharel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <GitLabIcon className="w-4 h-4 text-orange-500" />
                <span>GitLab</span>
              </a>
            </Button>

            <Button asChild variant="ghost" size="lg" className="h-12 px-5 text-muted-foreground hover:text-foreground">
              <Link href="/resume" className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-400" />
                <span>Full Resume</span>
              </Link>
            </Button>
          </div>

          <div className="pt-4 text-xs text-muted-foreground flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Direct Email: prasangaramanpokharel@gmail.com</span>
          </div>
        </div>
      </div>
    </section>
  )
}
