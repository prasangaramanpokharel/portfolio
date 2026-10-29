"use client";

import * as React from "react";
import Link from "next/link";
import { Terminal, BookOpen, Layers, Award, Sparkles, ChevronRight } from "lucide-react";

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
      <div className="flex items-center gap-1.5 text-xs text-zinc-400">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3 text-zinc-600" />
        <span className="text-zinc-500">Learn</span>
        <ChevronRight className="size-3 text-zinc-600" />
        <span className="text-zinc-200 font-medium">DFX Canister SDK</span>
      </div>

      {/* Hero Title Block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-800">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Interactive Lab
            </span>
            <span className="text-xs font-mono text-zinc-500">DFX SDK v0.24.3</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            DFX Canister SDK Masterclass
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Master the official DFINITY Canister SDK through hands-on terminal simulations,
            Candid parameter guides, cryptographic identity management, and cycles tokenomics.
          </p>
        </div>

        {/* User Mastery Pill */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-xl shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Award className="size-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400 font-medium">SDK Mastery Level</div>
            <div className="font-mono text-sm font-bold text-white flex items-center gap-1.5">
              <span>{completedCount} / {totalCount} Done</span>
              <span className="text-emerald-400 text-xs">({percent}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Switcher */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-950 border border-zinc-800 w-full sm:w-fit shadow-lg">
        <button
          onClick={() => onSelectView("playground")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "playground"
              ? "bg-white text-black shadow-md"
              : "text-zinc-400 hover:text-white hover:bg-zinc-900"
          }`}
        >
          <Terminal className="size-4" />
          <span>Interactive Playground</span>
        </button>

        <button
          onClick={() => onSelectView("docs")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "docs"
              ? "bg-white text-black shadow-md"
              : "text-zinc-400 hover:text-white hover:bg-zinc-900"
          }`}
        >
          <BookOpen className="size-4" />
          <span>Full Documentation</span>
        </button>

        <button
          onClick={() => onSelectView("matrix")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "matrix"
              ? "bg-white text-black shadow-md"
              : "text-zinc-400 hover:text-white hover:bg-zinc-900"
          }`}
        >
          <Layers className="size-4" />
          <span>Command Matrix</span>
        </button>
      </div>
    </div>
  );
}
