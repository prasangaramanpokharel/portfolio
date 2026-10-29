"use client";

import * as React from "react";
import Link from "next/link";
import { Terminal, BookOpen, Layers, Award, ChevronRight } from "lucide-react";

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
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-muted/50 border border-border w-full sm:w-fit shadow-sm">
        <button
          onClick={() => onSelectView("playground")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "playground"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Terminal className="size-4" />
          <span>Interactive Playground</span>
        </button>

        <button
          onClick={() => onSelectView("docs")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "docs"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <BookOpen className="size-4" />
          <span>Full Documentation</span>
        </button>

        <button
          onClick={() => onSelectView("matrix")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "matrix"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Layers className="size-4" />
          <span>Command Matrix</span>
        </button>
      </div>
    </div>
  );
}
