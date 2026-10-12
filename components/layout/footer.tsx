import Link from "next/link"
import { Sparkles } from "lucide-react"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
              <span className="font-bold text-lg">Prasanga Pokharel</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Full Stack Software Developer specializing in Go systems, Next.js applications,
              real-time architecture, AI integrations, and Internet Computer blockchain solutions.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for freelance & contract work
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#skills" className="text-muted-foreground hover:text-foreground transition-colors">
                  Core Skills
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="text-muted-foreground hover:text-foreground transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/#packages" className="text-muted-foreground hover:text-foreground transition-colors">
                  Open Source Packages
                </Link>
              </li>
              <li>
                <Link href="/#showcase" className="text-muted-foreground hover:text-foreground transition-colors">
                  Portfolio Screens
                </Link>
              </li>
              <li>
                <Link href="/#certifications" className="text-muted-foreground hover:text-foreground transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-muted-foreground hover:text-foreground transition-colors">
                  Full Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Connect */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Connect
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://gitlab.com/prasangapokharel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <GitLabIcon className="w-4 h-4 text-orange-500 group-hover:scale-110 transition-transform" />
                  <span>GitLab Profile</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <LinkedInIcon className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/webdeveloperEN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <TelegramIcon className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
                  <span>Telegram (@webdeveloperEN)</span>
                </a>
              </li>
              <li>
                <Link
                  href="/project"
                  className="flex items-center gap-2 text-primary font-medium hover:underline pt-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start a Project</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Prasanga Raman Pokharel. Built with Next.js, shadcn/ui & Tailwind.</p>
          <p className="flex items-center gap-1">
            Engineered for performance, clarity, and speed
          </p>
        </div>
      </div>
    </footer>
  )
}
