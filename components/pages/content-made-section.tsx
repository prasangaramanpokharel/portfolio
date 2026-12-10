"use client"

import * as React from "react"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { PlayGlassIcon as Play } from "@thesvg/ui-react/play"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Iphone } from "@/components/ui/iphone"
import { TikTokIcon } from "@/components/ui/icons"
import type { SiteSectionRecord, ContentSectionData } from "@/lib/site-content"

interface ContentVideo {
  id: string
  title: string
  description: string
  videoSrc: string
  tiktokUrl: string
  tags: string[]
  badge?: string
}

const contentVideos: ContentVideo[] = [
  {
    id: "golden-boot",
    title: "Golden Boot Final: Mbappé vs Messi",
    description: "High-stakes tactical tournament breakdown analyzing the golden boot race and historical FIFA World Cup final records.",
    videoSrc: "/videos/golden-boot.mp4",
    tiktokUrl: "https://www.tiktok.com/@prasangapokharel/video/7664085962296773906",
    tags: ["#WorldCup2026", "#GoldenBoot", "#Mbappe", "#Messi"],
    badge: "Trending",
  },
  {
    id: "messi-vs-salah",
    title: "Messi 🇦🇷 vs Salah 🇪🇬 Knockout Clash",
    description: "Cinematic player-vs-player preview evaluating head-to-head attacking dynamics and quarterfinal qualification stakes.",
    videoSrc: "/videos/messi-vs-salah.mp4",
    tiktokUrl: "https://www.tiktok.com/@prasangapokharel/video/7659761857665797394",
    tags: ["#ArgentinaVsEgypt", "#Messi", "#Salah", "#FIFA"],
    badge: "Fan Favorite",
  },
  {
    id: "norway-vs-england",
    title: "Haaland vs Kane: Norway vs England",
    description: "Historical World Cup fixture analysis examining Erling Haaland's scoring run against England's tournament roster.",
    videoSrc: "/videos/norway-vs-england.mp4",
    tiktokUrl: "https://www.tiktok.com/@prasangapokharel/video/7660885256697842951",
    tags: ["#Haaland", "#HarryKane", "#Norway", "#WorldCup"],
    badge: "Viral Pick",
  },
]

export function ContentMadeSection({ section }: { section?: SiteSectionRecord<ContentSectionData> }) {
  const items = section?.data?.items?.length ? section.data.items : contentVideos
  const badge = section?.badge || "Short-Form Media"
  const title = section?.title || "Content Made"
  const subtitle = section?.subtitle || "High-retention viral sports breakdowns and short-form storytelling created for TikTok. All videos autoplay live in mobile viewport mockups."

  return (
    <section id="content-made" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              <Sparkles className="size-3 mr-1 text-primary" />
              <span>{badge}</span>
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          </div>

          <Button asChild variant="outline" size="sm" className="self-start md:self-auto border-border/70 hover:border-primary/50 shrink-0">
            <a
              href="https://www.tiktok.com/@prasangapokharel"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <TikTokIcon className="size-3.5" />
              <span>@prasangapokharel on TikTok</span>
              <ExternalLink className="size-3 text-muted-foreground" />
            </a>
          </Button>
        </div>

        {/* 3-Column Phone Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-start">
          {items.map((video) => (
            <div
              key={video.id}
              className="group flex flex-col items-center space-y-5 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm p-4 sm:p-6 transition-[colors,box-shadow] duration-300 hover:border-border hover:bg-card/80 hover:shadow-xl"
            >
              {/* iPhone Device Mockup with Video Autoplay */}
              <div className="w-full max-w-[280px] sm:max-w-[300px] md:max-w-[320px] mx-auto drop-shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]">
                <Iphone videoSrc={video.videoSrc} />
              </div>

              {/* Video Info & TikTok Action */}
              <div className="w-full space-y-3 text-center sm:text-left pt-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold">
                    <Play className="size-2.5 fill-primary" />
                    <span>Autoplaying</span>
                  </div>
                  {video.badge && (
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md border border-border/50">
                      {video.badge}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-foreground text-base tracking-tight group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {video.description}
                  </p>
                </div>

                {/* Hashtags */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 pt-1">
                  {video.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-muted-foreground/80 bg-muted/30 px-1.5 py-0.5 rounded border border-border/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Open in TikTok Button */}
                <div className="pt-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full border-border/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors text-xs font-semibold"
                  >
                    <a
                      href={video.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5"
                    >
                      <TikTokIcon className="size-3.5" />
                      <span>Watch with Audio on TikTok</span>
                      <ExternalLink className="size-3 ml-0.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
