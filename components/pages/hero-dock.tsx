"use client"

import Link from "next/link"
import { FileText, Mail, Sparkles, FolderGit2 } from "lucide-react"
import { Dock, DockIcon } from "@/components/ui/dock"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export function HeroDock() {
  return (
    <div className="pt-2">
      <Dock
        iconSize={38}
        iconMagnification={54}
        iconDistance={120}
        className="bg-card/60 backdrop-blur-xl border-border/60 shadow-xl shadow-black/5 mt-0 h-[52px]"
      >
        <DockIcon className="hover:bg-accent/60 transition-colors">
          <a
            href="https://gitlab.com/prasangapokharel"
            target="_blank"
            rel="noopener noreferrer"
            title="GitLab Profile"
            className="flex items-center justify-center size-full"
          >
            <GitLabIcon className="w-5 h-5 text-orange-500" />
          </a>
        </DockIcon>

        <DockIcon className="hover:bg-accent/60 transition-colors">
          <a
            href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn Profile"
            className="flex items-center justify-center size-full"
          >
            <LinkedInIcon className="w-5 h-5 text-blue-500" />
          </a>
        </DockIcon>

        <DockIcon className="hover:bg-accent/60 transition-colors">
          <a
            href="https://t.me/webdeveloperEN"
            target="_blank"
            rel="noopener noreferrer"
            title="Telegram Message"
            className="flex items-center justify-center size-full"
          >
            <TelegramIcon className="w-5 h-5 text-sky-400" />
          </a>
        </DockIcon>

        <DockIcon className="hover:bg-accent/60 transition-colors">
          <Link
            href="/resume"
            title="Read Resume"
            className="flex items-center justify-center size-full"
          >
            <FileText className="w-5 h-5 text-purple-400" />
          </Link>
        </DockIcon>

        <DockIcon className="hover:bg-accent/60 transition-colors">
          <a
            href="mailto:prasangaramanpokharel@gmail.com"
            title="Send Email"
            className="flex items-center justify-center size-full"
          >
            <Mail className="w-5 h-5 text-emerald-400" />
          </a>
        </DockIcon>

        <DockIcon className="hover:bg-accent/60 transition-colors">
          <Link
            href="/project"
            title="Start a Project"
            className="flex items-center justify-center size-full"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
          </Link>
        </DockIcon>
      </Dock>
    </div>
  )
}
