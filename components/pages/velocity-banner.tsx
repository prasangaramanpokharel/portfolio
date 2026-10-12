"use client"

import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity"

export function VelocityBanner() {
  return (
    <div className="py-6 overflow-hidden border-y border-border/40 bg-muted/20 backdrop-blur-xs select-none">
      <ScrollVelocityContainer>
        <ScrollVelocityRow baseVelocity={2.5} direction={1}>
          <div className="flex items-center gap-8 mx-4 text-xs sm:text-sm font-mono uppercase tracking-widest text-muted-foreground/80 font-bold">
            <span className="text-foreground">GO ARCHITECTURE</span>
            <span className="text-primary font-black">✦</span>
            <span className="text-foreground">NEXT.JS 16</span>
            <span className="text-primary font-black">✦</span>
            <span className="text-foreground">MOTOKO & ICP</span>
            <span className="text-primary font-black">✦</span>
            <span className="text-foreground">AI RAG AGENTS</span>
            <span className="text-primary font-black">✦</span>
            <span className="text-foreground">FASTAPI</span>
            <span className="text-primary font-black">✦</span>
            <span className="text-foreground">POSTGRESQL & REDIS</span>
            <span className="text-primary font-black">✦</span>
            <span className="text-foreground">HIGH CONCURRENCY</span>
            <span className="text-primary font-black">✦</span>
          </div>
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={2.5} direction={-1}>
          <div className="flex items-center gap-8 mx-4 text-xs sm:text-sm font-mono uppercase tracking-widest text-primary/80 font-semibold pt-2">
            <span>TYPESAFE WEB3</span>
            <span className="text-muted-foreground/40">✦</span>
            <span>CLEAN CODE</span>
            <span className="text-muted-foreground/40">✦</span>
            <span>INTERNET IDENTITY</span>
            <span className="text-muted-foreground/40">✦</span>
            <span>ESEWA & KHALTI GATEWAYS</span>
            <span className="text-muted-foreground/40">✦</span>
            <span>DISTRIBUTED SYSTEMS</span>
            <span className="text-muted-foreground/40">✦</span>
            <span>PRODUCTION DEPLOYMENTS</span>
            <span className="text-muted-foreground/40">✦</span>
          </div>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
    </div>
  )
}
