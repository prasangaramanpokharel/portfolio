"use client"

import * as React from "react"
import Link from "next/link"
import { MenuGlassIcon as Menu } from "@thesvg/ui-react/menu"
import { XGlassIcon as X } from "@thesvg/ui-react/x"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { MotionHighlight, MotionHighlightItem } from "@/components/ui/motion-highlight"
import { cn } from "@/lib/utils"

const navItems = [
  {
    name: "Skills",
    href: "/skillfullstack",
    highlight: true,
  },
  { name: "Blog", href: "/blog" },
  { name: "Learn DFX", href: "/learn/dfx" },
  { name: "Resume", href: "/resume" },
  { name: "Project", href: "/project" },
  { name: "Contact", href: "mailto:prasangaramanpokharel@gmail.com" },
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
        "sticky top-0 left-0 right-0 z-50 py-3.5 transition-colors duration-300 bg-background/85 backdrop-blur-md border-b",
        scrolled
          ? "border-border/60 shadow-sm"
          : "border-border/20"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center font-semibold text-lg tracking-tight hover:opacity-90 transition-opacity"
        >
          <span className="font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
            Prasanga Pokharel
          </span>
        </Link>

        {/* Desktop Nav with Smooth Motion Highlight */}
        <nav className="hidden md:flex items-center rounded-full border border-border/40 bg-background/60 backdrop-blur-md p-1 shadow-sm">
          <MotionHighlight
            hover
            className="flex items-center gap-0.5"
            highlightClassName="rounded-full bg-accent/70"
          >
            {navItems.map((item) => (
              <MotionHighlightItem key={item.name} value={item.name} asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "text-xs lg:text-sm font-medium px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1.5",
                    item.highlight
                      ? "text-primary hover:text-primary font-semibold bg-primary/10 border border-primary/25 shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.highlight && (
                    <Sparkles className="w-3.5 h-3.5 text-primary fill-primary/20 animate-pulse shrink-0" />
                  )}
                  <span>{item.name}</span>
                </Link>
              </MotionHighlightItem>
            ))}
          </MotionHighlight>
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
                className={cn(
                  "text-base font-medium px-3 py-2 rounded-lg transition-colors flex items-center gap-2",
                  item.highlight
                    ? "text-primary font-semibold bg-primary/10"
                    : "text-foreground/80 hover:text-primary hover:bg-accent/40"
                )}
              >
                {item.highlight && (
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                )}
                <span>{item.name}</span>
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
