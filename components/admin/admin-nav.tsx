"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Inbox,
  FileText,
  PlusCircle,
  MessageSquare,
  Sparkles,
  ArrowLeft,
  ExternalLink,
  BarChart3,
  Shield,
  Layers,
} from "lucide-react"

export function AdminNav() {
  const pathname = usePathname()

  const navLinks = [
    {
      name: "Inquiries",
      href: "/admin",
      icon: Inbox,
      active: pathname === "/admin",
    },
    {
      name: "Blog Posts",
      href: "/admin/blog",
      icon: FileText,
      active: pathname === "/admin/blog",
    },
    {
      name: "Analytics",
      href: "/admin/blog/analytics",
      icon: BarChart3,
      active: pathname === "/admin/blog/analytics",
    },
    {
      name: "New Article",
      href: "/admin/blog/create",
      icon: PlusCircle,
      active: pathname === "/admin/blog/create",
    },
    {
      name: "Blog Comments",
      href: "/admin/blog/comments",
      icon: MessageSquare,
      active: pathname === "/admin/blog/comments",
    },
  ]

  return (
    <aside className="w-full md:w-64 bg-card/70 border-b md:border-b-0 md:border-r border-border/60 p-4 md:p-6 shrink-0 flex flex-col justify-between">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2">
          <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold">
            <Shield className="size-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">Admin Console</h2>
            <p className="text-[11px] text-muted-foreground">Neon & AI Operations</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
          {navLinks.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  item.active
                    ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Bottom Quick Links */}
      <div className="pt-6 border-t border-border/50 hidden md:flex flex-col gap-2">
        <Link
          href="/blog"
          target="_blank"
          className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
        >
          <span>View Public Blog</span>
          <ExternalLink className="size-3" />
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
        >
          <ArrowLeft className="size-3" />
          <span>Exit to Portfolio</span>
        </Link>
      </div>
    </aside>
  )
}
