import Link from "next/link"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Bio */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <span className="font-bold text-lg text-foreground">Prasanga Pokharel</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Full Stack Software Developer specializing in Go systems, Next.js applications,
              real-time architecture, AI integrations, and Internet Computer blockchain solutions.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors font-medium text-primary/90">
                  Technical Blog
                </Link>
              </li>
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
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Legal Compliance */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Prasanga Raman Pokharel. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/privacy" className="hover:text-foreground transition-colors underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-foreground transition-colors underline-offset-4 hover:underline">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="/admin" className="text-muted-foreground/60 hover:text-muted-foreground transition-colors">
              Admin
            </Link>
          </div>
        </div>

        {/* Ad & Affiliate Disclosure */}
        <div className="pt-4 text-center sm:text-left text-[11px] text-muted-foreground/60">
          <p>
            Disclosure: This website displays programmatic advertisements via verified advertising partners (Adcash) and may contain technical affiliate references to support server infrastructure.
          </p>
        </div>
      </div>
    </footer>
  )
}
