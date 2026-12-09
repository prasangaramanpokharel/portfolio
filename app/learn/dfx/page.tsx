"use client";

import * as React from "react";
import { LearnHeader } from "@/components/learn/layout/learn-header";
import { InteractiveTerminal } from "@/components/learn/interactive-terminal";
import { ChallengesTracker } from "@/components/learn/challenges-tracker";
import { DocViewer } from "@/components/learn/doc-viewer";
import { CommandMatrix } from "@/components/learn/command-matrix";
import { DFX_CHALLENGES } from "@/components/learn/dfx-data";
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { TrophyGlassIcon as Trophy } from "@thesvg/ui-react/trophy"
import { CircleCheckGlassIcon as CheckCircle } from "@thesvg/ui-react/circle-check"
import { ArrowRightGlassIcon as ArrowRight } from "@thesvg/ui-react/arrow-right"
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
    queueMicrotask(() => {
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
    });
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
  }, []);

  const nextChallenge = DFX_CHALLENGES.find((c) => !completedIds.includes(c.id)) || null;
  const isAllComplete = completedIds.length === DFX_CHALLENGES.length && DFX_CHALLENGES.length > 0;

  return (
    <div className="min-h-screen bg-background text-foreground pt-8 sm:pt-12 pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header with Navigation and Progress */}
        <LearnHeader
          activeView={activeView}
          onSelectView={setActiveView}
          completedCount={completedIds.length}
          totalCount={DFX_CHALLENGES.length}
        />

        {/* Challenge Completion Banner */}
        {lastCompletedTitle && (
          <div className="bg-success/10 border border-success/30 text-foreground px-4 py-3 rounded-xl flex items-center justify-between gap-4 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-success/20 text-success">
                <CheckCircle className="size-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-success">Challenge Completed</p>
                <p className="text-sm font-medium text-foreground">{lastCompletedTitle}</p>
              </div>
            </div>
            <span className="text-xs font-mono bg-success/20 text-success px-2.5 py-1 rounded-full border border-success/30">
              Progress saved
            </span>
          </div>
        )}

        {/* All Challenges Conquered Toast / Banner */}
        {isAllComplete && isLoaded && (
          <div className="bg-warning/10 border border-warning/30 rounded-2xl p-6 text-foreground flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-warning/20 text-warning border border-warning/30">
                <Trophy className="size-8" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-foreground">All 10 Challenges Mastered</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-warning/20 text-warning border border-warning/30">
                    <Sparkles className="size-3" />
                    ICP Protocol Master
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  You have successfully executed replica management, canister calls, identities, cycles minting, and diagnostics in the simulator.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveView("matrix")}
              className="border-warning/40 text-foreground hover:bg-warning/20 text-xs shrink-0"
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
                nextChallenge={nextChallenge}
                onRunNextChallenge={handleRunCommand}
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
