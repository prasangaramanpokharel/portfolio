"use client";

import * as React from "react";
import Link from "next/link";
import { TerminalGlassIcon as Terminal } from "@thesvg/ui-react/terminal"
import { BookOpenGlassIcon as BookOpen } from "@thesvg/ui-react/book-open"
import { LayersGlassIcon as Layers } from "@thesvg/ui-react/layers"
import { AwardGlassIcon as Award } from "@thesvg/ui-react/award"
import { ChevronRightGlassIcon as ChevronRight } from "@thesvg/ui-react/chevron-right"
import { Button } from "@/components/ui/button";

interface LearnHeaderProps {
  activeView: "playground" | "docs" | "matrix";
  onSelectView: (view: "playground" | "docs" | "matrix") => void;
  completedCount: number;
  totalCount: number;
}

export function LearnHeader({
  activeView,
  onSelectView,
  completedCount,
  totalCount,
}: LearnHeaderProps) {
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3 text-muted-foreground" />
        <span className="text-muted-foreground">Learn</span>
        <ChevronRight className="size-3 text-muted-foreground" />
        <span className="text-foreground font-medium">DFX Canister SDK</span>
      </div>

      {/* Hero Title Block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success/10 text-success border border-success/20">
              <span className="size-1.5 rounded-full bg-success animate-pulse" />
              Interactive Lab
            </span>
            <span className="text-xs font-mono text-muted-foreground">DFX SDK v0.24.3</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            DFX Canister SDK Masterclass
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Master the official DFINITY Canister SDK through hands-on terminal simulations,
            Candid parameter guides, cryptographic identity management, and cycles tokenomics.
          </p>
        </div>

        {/* User Mastery Pill */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-card border border-border shadow-xl shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning/10 border border-warning/20 text-warning">
            <Award className="size-6" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground font-medium">SDK Mastery Level</div>
            <div className="font-mono text-sm font-bold text-foreground flex items-center gap-1.5">
              <span>{completedCount} / {totalCount} Done</span>
              <span className="text-success text-xs">({percent}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-muted/50 border border-border w-full sm:w-fit shadow-sm">
        <Button
          variant={activeView === "playground" ? "default" : "ghost"}
          size="sm"
          onClick={() => onSelectView("playground")}
          className="flex-1 sm:flex-initial gap-2 rounded-xl"
        >
          <Terminal className="size-4" />
          <span>Interactive Playground</span>
        </Button>

        <Button
          variant={activeView === "docs" ? "default" : "ghost"}
          size="sm"
          onClick={() => onSelectView("docs")}
          className="flex-1 sm:flex-initial gap-2 rounded-xl"
        >
          <BookOpen className="size-4" />
          <span>Full Documentation</span>
        </Button>

        <Button
          variant={activeView === "matrix" ? "default" : "ghost"}
          size="sm"
          onClick={() => onSelectView("matrix")}
          className="flex-1 sm:flex-initial gap-2 rounded-xl"
        >
          <Layers className="size-4" />
          <span>Command Matrix</span>
        </Button>
      </div>
    </div>
  );
}
