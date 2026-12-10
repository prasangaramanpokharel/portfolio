"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LayoutDashboardGlassIcon as LayoutDashboard } from "@thesvg/ui-react/layout-dashboard"
import { FileTextGlassIcon as FileText } from "@thesvg/ui-react/file-text"
import { CirclePlusGlassIcon as PlusCircle } from "@thesvg/ui-react/circle-plus"
import { MessageSquareGlassIcon as MessageSquare } from "@thesvg/ui-react/message-square"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { ChartColumnGlassIcon as BarChart3 } from "@thesvg/ui-react/chart-column"
import { ShieldGlassIcon as Shield } from "@thesvg/ui-react/shield"
import { DatabaseGlassIcon as Database } from "@thesvg/ui-react/database"
import { LogOutGlassIcon as LogOut } from "@thesvg/ui-react/log-out"
import { CpuGlassIcon as Cpu } from "@thesvg/ui-react/cpu"
import { LayersGlassIcon as Layers } from "@thesvg/ui-react/layers"

export function AdminNav({ onLogout, adminEmail }: { onLogout?: () => void; adminEmail?: string }) {
  const pathname = usePathname()

  const navLinks = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      name: "Mission Onchain",
      href: "/admin/onchain",
      icon: Cpu,
      active: pathname === "/admin/onchain",
    },
    {
      name: "Site Sections",
      href: "/admin/sections",
      icon: Layers,
      active: pathname === "/admin/sections",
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
    <aside className="w-full md:w-64 bg-card/80 border-b md:border-b-0 md:border-r border-border/60 p-4 md:p-6 shrink-0 flex flex-col justify-between backdrop-blur-md">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2">
          <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold shadow-xs">
            <Shield className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">Admin Portal</h2>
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

      {/* Bottom Section */}
      <div className="pt-6 border-t border-border/50 hidden md:flex flex-col gap-3">
        {/* Status Pills */}
        <div className="px-2 py-2 rounded-xl bg-background/50 border border-border/50 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Database className="size-3 text-emerald-500" />
              <span>Neon Postgres</span>
            </span>
            <span className="text-emerald-500 font-semibold font-mono text-[10px]">3NF Ready</span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-3 text-primary" />
              <span>DeepSeek AI</span>
            </span>
            <span className="text-primary font-semibold font-mono text-[10px]">V4.1 Flash</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-1 text-xs">
          <Link
            href="/blog"
            target="_blank"
            className="flex items-center justify-between px-3 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
          >
            <span>View Public Blog</span>
            <ExternalLink className="size-3" />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
          >
            <ArrowLeft className="size-3" />
            <span>Return to Portfolio</span>
          </Link>
        </div>

        {/* User Capsule & Logout */}
        {adminEmail && (
          <div className="pt-2 border-t border-border/40 flex items-center justify-between px-2">
            <div className="truncate pr-2">
              <p className="text-xs font-semibold text-foreground truncate">Prasanga Pokharel</p>
              <p className="text-[10px] text-muted-foreground truncate font-mono">{adminEmail}</p>
            </div>
            {onLogout && (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={onLogout}
                title="Sign out of Admin Console"
                className="size-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              >
                <LogOut className="size-3.5" />
              </Button>
            )}
          </div>
        )}
      </div>
    </aside>
  )
}
