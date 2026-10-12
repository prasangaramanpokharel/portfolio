"use client"

import Link from "next/link"
import { FileText, Mail, Sparkles } from "lucide-react"
import { Dock, DockIcon } from "@/components/ui/dock"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export function HeroDock() {
  return (
    <div className="flex items-center justify-start w-full">
      <Dock
        iconSize={38}
        iconMagnification={52}
        iconDistance={120}
        className="mx-0 ml-0 mr-auto mt-0 h-[50px] bg-card/60 backdrop-blur-xl border border-border/60 shadow-lg shadow-black/5 rounded-2xl"
      >
        {/* GitLab */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <a
            href="https://gitlab.com/prasangapokharel"
            target="_blank"
            rel="noopener noreferrer"
            title="GitLab (@prasangapokharel)"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <GitLabIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          </a>
        </DockIcon>

        {/* Go Devicon */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <a
            href="#skills"
            title="Go Systems Architecture"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <i className="devicon-go-plain text-xl transition-transform duration-200 group-hover:scale-110" />
          </a>
        </DockIcon>

        {/* Next.js Devicon */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <a
            href="#projects"
            title="Next.js 16 Applications"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <i className="devicon-nextjs-plain text-xl transition-transform duration-200 group-hover:scale-110" />
          </a>
        </DockIcon>

        {/* LinkedIn */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <a
            href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn Profile"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <LinkedInIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          </a>
        </DockIcon>

        {/* Telegram */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <a
            href="https://t.me/webdeveloperEN"
            target="_blank"
            rel="noopener noreferrer"
            title="Telegram (@webdeveloperEN)"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <TelegramIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          </a>
        </DockIcon>

        {/* Resume */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <Link
            href="/resume"
            title="Read Official Resume"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <FileText className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          </Link>
        </DockIcon>

        {/* Email */}
        <DockIcon className="hover:bg-primary/10 transition-colors group">
          <a
            href="mailto:prasangaramanpokharel@gmail.com"
            title="Send Email"
            className="flex items-center justify-center size-full text-foreground/75 group-hover:text-foreground transition-colors"
          >
            <Mail className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          </a>
        </DockIcon>

        {/* Start Project */}
        <DockIcon className="hover:bg-primary/15 transition-colors group">
          <Link
            href="/project"
            title="Start a Project"
            className="flex items-center justify-center size-full text-primary group-hover:text-primary transition-colors"
          >
            <Sparkles className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          </Link>
        </DockIcon>
      </Dock>
    </div>
  )
}
