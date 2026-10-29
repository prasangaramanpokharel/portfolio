"use client";

import * as React from "react";
import { LearnHeader } from "@/components/learn/layout/learn-header";
import { InteractiveTerminal } from "@/components/learn/interactive-terminal";
import { ChallengesTracker } from "@/components/learn/challenges-tracker";
import { DocViewer } from "@/components/learn/doc-viewer";
import { CommandMatrix } from "@/components/learn/command-matrix";
import { DFX_CHALLENGES } from "@/components/learn/dfx-data";
import { Sparkles, Trophy, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "dfx_mastery_progress_v1";

export default function DfxLearnPage() {
  const [activeView, setActiveView] = React.useState<"playground" | "docs" | "matrix">("playground");
  const [completedIds, setCompletedIds] = React.useState<string[]>([]);
  const [injectedCommand, setInjectedCommand] = React.useState<string | undefined>(undefined);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [lastCompletedTitle, setLastCompletedTitle] = React.useState<string | null>(null);

  // Load progress from localStorage on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompletedIds(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load DFX progress from localStorage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save progress to localStorage
  const handleChallengeCompleted = React.useCallback((challengeId: string) => {
    setCompletedIds((prev) => {
      if (prev.includes(challengeId)) return prev;
      const next = [...prev, challengeId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Failed to save DFX progress to localStorage", e);
      }
      const challenge = DFX_CHALLENGES.find((c) => c.id === challengeId);
      if (challenge) {
        setLastCompletedTitle(challenge.title);
        setTimeout(() => setLastCompletedTitle(null), 4000);
      }
      return next;
    });
  }, []);

  const handleResetProgress = React.useCallback(() => {
    setCompletedIds([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error("Failed to reset DFX progress in localStorage", e);
    }
  }, []);

  const handleRunCommand = React.useCallback((command: string) => {
    setInjectedCommand(command);
    setActiveView("playground");
    window.scrollTo({ top: 120, behavior: "smooth" });
  }, []);

  const isAllComplete = completedIds.length === DFX_CHALLENGES.length && DFX_CHALLENGES.length > 0;

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Header with Navigation and Progress */}
        <LearnHeader
          activeView={activeView}
          onSelectView={setActiveView}
          completedCount={completedIds.length}
          totalCount={DFX_CHALLENGES.length}
        />

        {/* Challenge Completion Banner */}
        {lastCompletedTitle && (
          <div className="bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 px-4 py-3 rounded-xl flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                <CheckCircle className="size-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Challenge Completed!</p>
                <p className="text-sm font-medium text-white">{lastCompletedTitle}</p>
              </div>
            </div>
            <span className="text-xs font-mono bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30">
              Progress saved
            </span>
          </div>
        )}

        {/* All Challenges Conquered Toast / Banner */}
        {isAllComplete && isLoaded && (
          <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-orange-500/10 border border-amber-500/30 rounded-2xl p-6 text-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Trophy className="size-8" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white">All 10 Challenges Mastered!</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    <Sparkles className="size-3" />
                    ICP Protocol Master
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300">
                  You have successfully executed replica management, canister calls, identities, cycles minting, and diagnostics in the simulator.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveView("matrix")}
              className="border-amber-500/30 text-amber-200 hover:bg-amber-500/20 text-xs shrink-0"
            >
              Explore Full Matrix
              <ArrowRight className="size-3.5 ml-1.5" />
            </Button>
          </div>
        )}

        {/* Tab 1: Interactive Playground */}
        {activeView === "playground" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Terminal Column (7 cols) */}
            <div className="lg:col-span-7">
              <InteractiveTerminal
                onChallengeCompleted={handleChallengeCompleted}
                injectedCommand={injectedCommand}
                onClearInjectedCommand={() => setInjectedCommand(undefined)}
              />
            </div>

            {/* Missions / Challenges Column (5 cols) */}
            <div className="lg:col-span-5">
              <ChallengesTracker
                completedIds={completedIds}
                onSelectCommand={handleRunCommand}
                onResetProgress={handleResetProgress}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Full Documentation */}
        {activeView === "docs" && (
          <div>
            <DocViewer onRunInTerminal={handleRunCommand} />
          </div>
        )}

        {/* Tab 3: Command Matrix */}
        {activeView === "matrix" && (
          <div>
            <CommandMatrix onRunInTerminal={handleRunCommand} />
          </div>
        )}
      </main>
    </div>
  );
}
