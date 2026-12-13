"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { ChartColumnGlassIcon as BarChart3 } from "@thesvg/ui-react/chart-column"
import { ChevronDownGlassIcon as ChevronDown } from "@thesvg/ui-react/chevron-down"
import { CpuGlassIcon as Cpu } from "@thesvg/ui-react/cpu"
import { DatabaseGlassIcon as Database } from "@thesvg/ui-react/database"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { FileTextGlassIcon as FileText } from "@thesvg/ui-react/file-text"
import { LayersGlassIcon as Layers } from "@thesvg/ui-react/layers"
import { LayoutDashboardGlassIcon as LayoutDashboard } from "@thesvg/ui-react/layout-dashboard"
import { LogOutGlassIcon as LogOut } from "@thesvg/ui-react/log-out"
import { MessageSquareGlassIcon as MessageSquare } from "@thesvg/ui-react/message-square"
import { CirclePlusGlassIcon as PlusCircle } from "@thesvg/ui-react/circle-plus"
import { ShieldGlassIcon as Shield } from "@thesvg/ui-react/shield"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { TargetGlassIcon as Target } from "@thesvg/ui-react/target"
import { UsersGlassIcon as Users } from "@thesvg/ui-react/users"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export function AdminNav({
  onLogout,
  adminEmail,
}: {
  onLogout?: () => void
  adminEmail?: string
}) {
  const pathname = usePathname()
  const [outreachOpen, setOutreachOpen] = React.useState(true)
  const [blogOpen, setBlogOpen] = React.useState(true)

  return (
    <SidebarProvider className="w-auto min-h-0 md:min-h-screen shrink-0">
      {/* Mobile Header with SidebarTrigger */}
      <div className="flex md:hidden items-center justify-between w-full px-4 py-3 border-b border-border/60 bg-card/80 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <Shield className="size-4 text-primary" aria-hidden="true" />
            <span className="text-sm font-semibold text-foreground">Admin Portal</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/leads" />}>
            Leads
          </Button>
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/targets" />}>
            Targets
          </Button>
        </div>
      </div>

      <Sidebar collapsible="offcanvas" className="border-r border-border/60 bg-card/60">
        <SidebarHeader className="p-4 border-b border-border/40">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
              <Shield className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-foreground truncate">Admin Portal</p>
              <p className="text-xs text-muted-foreground truncate">ICPDB &amp; Onchain Ops</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2 py-3 gap-2">
          {/* Overview */}
          <SidebarGroup>
            <SidebarGroupLabel>Overview</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/admin"}
                    render={<Link href="/admin" />}
                  >
                    <LayoutDashboard aria-hidden="true" />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/admin/sections"}
                    render={<Link href="/admin/sections" />}
                  >
                    <Layers aria-hidden="true" />
                    <span>Site Sections</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Onchain Outreach */}
          <SidebarGroup>
            <SidebarGroupLabel>Onchain Outreach</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname.startsWith("/admin/leads")}
                    onClick={() => setOutreachOpen((v) => !v)}
                  >
                    <Users aria-hidden="true" />
                    <span>Agency Leads</span>
                    <ChevronDown
                      className={`ml-auto size-3.5 transition-transform ${
                        outreachOpen ? "rotate-0" : "-rotate-90"
                      }`}
                      aria-hidden="true"
                    />
                  </SidebarMenuButton>
                  {outreachOpen && (
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={pathname === "/admin/leads"}
                          render={<Link href="/admin/leads" />}
                        >
                          <span>All Agencies</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          render={<Link href="/admin/leads?status=interested" />}
                        >
                          <span>Interested</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          render={<Link href="/admin/leads?status=onchain_live" />}
                        >
                          <span>Onchain Live</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/admin/targets"}
                    render={<Link href="/admin/targets" />}
                  >
                    <Target aria-hidden="true" />
                    <span>Daily &amp; Weekly Targets</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/admin/onchain"}
                    render={<Link href="/admin/onchain" />}
                  >
                    <Cpu aria-hidden="true" />
                    <span>Mission Onchain</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Content & Blog */}
          <SidebarGroup>
            <SidebarGroupLabel>Content &amp; Blog</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/admin/blog"}
                    onClick={() => setBlogOpen((v) => !v)}
                  >
                    <FileText aria-hidden="true" />
                    <span>Blog &amp; Publishing</span>
                    <ChevronDown
                      className={`ml-auto size-3.5 transition-transform ${
                        blogOpen ? "rotate-0" : "-rotate-90"
                      }`}
                      aria-hidden="true"
                    />
                  </SidebarMenuButton>
                  {blogOpen && (
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={pathname === "/admin/blog"}
                          render={<Link href="/admin/blog" />}
                        >
                          <span>All Posts</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={pathname === "/admin/blog/create"}
                          render={<Link href="/admin/blog/create" />}
                        >
                          <PlusCircle className="size-3.5" aria-hidden="true" />
                          <span>New Article</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={pathname === "/admin/blog/analytics"}
                          render={<Link href="/admin/blog/analytics" />}
                        >
                          <BarChart3 className="size-3.5" aria-hidden="true" />
                          <span>Analytics</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={pathname === "/admin/blog/comments"}
                          render={<Link href="/admin/blog/comments" />}
                        >
                          <MessageSquare className="size-3.5" aria-hidden="true" />
                          <span>Comments</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="p-3 border-t border-border/40 gap-3">
          <div className="px-2.5 py-2 rounded-lg bg-background/60 border border-border/50 flex flex-col gap-1.5 text-xs">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Database className="size-3.5 text-emerald-500" aria-hidden="true" />
                <span>ICPDB Mainnet</span>
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs">
                v0.2.1
              </span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                <span>DeepSeek AI</span>
              </span>
              <span className="text-primary font-mono text-xs">Ready</span>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-xs">
            <Link
              href="/platform-onchain/create"
              target="_blank"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <span>Mission Onchain Page</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </Link>
            <Link
              href="/blog"
              target="_blank"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <span>View Public Blog</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <ArrowLeft className="size-3" aria-hidden="true" />
              <span>Return to Portfolio</span>
            </Link>
          </div>

          {adminEmail && (
            <div className="pt-2 border-t border-border/40 flex items-center justify-between px-1.5">
              <div className="truncate pr-2">
                <p className="text-xs font-semibold text-foreground truncate">Prasanga Pokharel</p>
                <p className="text-xs text-muted-foreground truncate font-mono">{adminEmail}</p>
              </div>
              {onLogout && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={onLogout}
                  title="Sign out of Admin Console"
                  className="text-muted-foreground hover:text-destructive"
                >
                  <LogOut className="size-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          )}
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}
