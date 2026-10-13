"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Open Source", href: "/#packages" },
  { name: "Showcase", href: "/#showcase" },
  { name: "Content", href: "/#content-made" },
  { name: "Certificates", href: "/#certifications" },
  { name: "Resume", href: "/resume" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 left-0 right-0 z-50 py-3.5 transition-all duration-300",
        scrolled
          ? "border-b border-border/40 bg-background/85 backdrop-blur-xl shadow-xs"
          : "border-b border-white/10 dark:border-white/5 bg-transparent backdrop-blur-xs"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-semibold text-lg tracking-tight hover:opacity-90 transition-opacity"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20 group-hover:scale-125 transition-transform" />
          <span className="font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
            Prasanga Pokharel
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/40 bg-background/60 backdrop-blur-md px-3 py-1.5 shadow-sm">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs lg:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 px-3 py-1.5 rounded-full transition-all"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-2">
          <ThemeToggle />
          
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-xs h-9 text-muted-foreground hover:text-foreground"
          >
            <a
              href="https://gitlab.com/prasangapokharel"
              target="_blank"
              rel="noopener noreferrer"
              title="GitLab Profile"
              className="flex items-center"
            >
              <i className="devicon-gitlab-plain colored text-sm mr-1.5" />
              GitLab
            </a>
          </Button>

          <Button
            asChild
            size="sm"
            className="text-xs h-9 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
          >
            <Link href="/project">
              Start Project
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-border/50 bg-background/95 backdrop-blur-xl px-4 py-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-foreground/80 hover:text-primary px-3 py-2 rounded-lg hover:bg-accent/40 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-border/40 flex flex-col gap-2">
            <Button asChild variant="outline" className="w-full justify-center">
              <a
                href="https://gitlab.com/prasangapokharel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <i className="devicon-gitlab-plain colored text-base mr-2" />
                GitLab Profile
              </a>
            </Button>
            <Button asChild className="w-full justify-center bg-primary text-primary-foreground">
              <Link href="/project" onClick={() => setMobileMenuOpen(false)}>
                Start a Project
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
