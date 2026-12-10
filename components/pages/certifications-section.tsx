"use client"

import * as React from "react"
import Image from "next/image"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { CircleCheckGlassIcon as CheckCircle } from "@thesvg/ui-react/circle-check"
import { Maximize2GlassIcon as Maximize2 } from "@thesvg/ui-react/maximize-2"
import { XGlassIcon as X } from "@thesvg/ui-react/x"
import { AwardGlassIcon as Award } from "@thesvg/ui-react/award"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { SiteSectionRecord, CertificationsSectionData } from "@/lib/site-content"

interface Certification {
  title: string
  issuer: string
  image: string
  description: string
  verifyUrl?: string
  badgeText?: string
}

const certs: Certification[] = [
  {
    title: "Google AI Essentials",
    issuer: "Google",
    badgeText: "Google AI",
    image: "/certification/Google Ai Essentials Certification.png",
    description: "Generative AI fundamentals, prompt engineering, productivity automation, and ethical AI deployment.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/E8UFBK3FZ4TX",
  },
  {
    title: "Meta Database Engineer",
    issuer: "Meta",
    badgeText: "Meta Professional",
    image: "/certification/MetaCertifedDatabaseEngineer.png",
    description: "Relational database modeling, query optimization, MySQL administration, schema migration, and transaction control.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/T7U86NRLPRL3",
  },
  {
    title: "ADP Certified Analyst",
    issuer: "ADP / Coursera",
    badgeText: "ADP Analytics",
    image: "/certification/ADP Certified Analyst.png",
    description: "Statistical and quantitative business analytics, data-driven modeling, and corporate compensation metrics.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/HJTYNEV4YW4S",
  },
  {
    title: "Next.js Production Engineering",
    issuer: "Full Stack Academy",
    badgeText: "Next.js 16",
    image: "/certification/nextjs completion Certificate.png",
    description: "Full stack production application architecture, Server Components, streaming, caching, and Vercel edge deployment.",
  },
]

export function CertificationsSection({ section }: { section?: SiteSectionRecord<CertificationsSectionData> }) {
  const [selectedCert, setSelectedCert] = React.useState<Certification | null>(null)
  const items = section?.data?.items?.length ? section.data.items : certs
  const badge = section?.badge || "Credentials"
  const title = section?.title || "Professional Certifications"
  const subtitle = section?.subtitle || "Formal technical credentials from Google, Meta, and industry institutions. Click any certificate to inspect full resolution."

  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
            {badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((cert) => (
            <Card
              key={cert.title}
              className="relative flex flex-col justify-between overflow-hidden border-border/60 bg-card/60 backdrop-blur-md pt-0 hover:border-primary/50 transition-[colors,box-shadow] duration-300 hover:shadow-xl hover:shadow-primary/5 group"
            >
              <div>
                {/* Certificate Preview Image Container matching exact 4:3 certificate aspect ratio */}
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden bg-muted/40 border-b border-border/40 cursor-pointer flex items-center justify-center p-2.5 sm:p-3"
                  onClick={() => setSelectedCert(cert)}
                >
                  {/* Subtle dark tint overlay */}
                  <div className="absolute inset-0 z-10 bg-black/20 group-hover:bg-black/5 transition-colors pointer-events-none" />

                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    fill
                    className="relative z-0 object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />

                  {/* Hover expand badge */}
                  <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-background/80 text-foreground text-xs font-medium backdrop-blur-md shadow-md border border-border/50 flex items-center gap-1.5">
                      <Maximize2 className="size-3 text-primary" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>

                {/* Formal Card Header with CardAction */}
                <CardHeader className="space-y-1.5 p-4">
                  <CardAction>
                    <Badge variant="secondary" className="font-semibold text-xs border border-border/60 bg-muted/80">
                      {cert.badgeText || cert.issuer}
                    </Badge>
                  </CardAction>
                  <CardTitle className="text-base font-bold text-foreground">
                    {cert.title}
                  </CardTitle>
                  <CardDescription className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
                    {cert.description}
                  </CardDescription>
                </CardHeader>
              </div>

              {/* Formal Card Footer with Verify Action */}
              <CardFooter className="p-4 pt-2 pb-4 mt-auto">
                {cert.verifyUrl ? (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full text-xs h-9 border-border/60 hover:bg-accent/60 group-hover:border-primary/40"
                  >
                    <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1.5 text-primary" />
                    </a>
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled
                    className="w-full text-xs h-9 cursor-default opacity-85"
                  >
                    <CheckCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
                    <span>Verified Credential</span>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Certificate Inspection */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in-0 duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col bg-background/95 border border-border/80 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60 bg-muted/30">
              <div className="flex items-center gap-2">
                <Award className="size-4 text-primary" />
                <h4 className="text-sm font-bold text-foreground">
                  {selectedCert.title} • {selectedCert.issuer}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                {selectedCert.verifyUrl && (
                  <Button asChild size="sm" variant="outline" className="text-xs h-8">
                    <a href={selectedCert.verifyUrl} target="_blank" rel="noopener noreferrer">
                      <span>Verify Online</span>
                      <ExternalLink className="w-3 h-3 ml-1 text-primary" />
                    </a>
                  </Button>
                )}
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-full"
                  title="Close Certificate"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>

            {/* Certificate Viewport */}
            <div className="relative w-full h-[65vh] sm:h-[75vh] bg-black/90 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 95vw, 1200px"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
