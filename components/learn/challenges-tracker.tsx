"use client";

import * as React from "react";
import { CheckCircle2, Circle, Trophy, ArrowRight, RotateCcw } from "lucide-react";
import { DFX_CHALLENGES } from "./dfx-data";

interface ChallengesTrackerProps {
  completedIds: string[];
  onSelectCommand: (command: string) => void;
  onResetProgress: () => void;
}

export function ChallengesTracker({
  completedIds,
  onSelectCommand,
  onResetProgress,
}: ChallengesTrackerProps) {
  const earnedXP = DFX_CHALLENGES.filter((c) => completedIds.includes(c.id)).reduce(
    (acc, c) => acc + c.xp,
    0
  );
  const progressPercent = Math.round((completedIds.length / DFX_CHALLENGES.length) * 100);

  const getRank = (percent: number) => {
    if (percent === 100) return "ICP Protocol Master";
    if (percent >= 70) return "Senior Canister Architect";
    if (percent >= 40) return "Motoko / Rust Developer";
    if (percent >= 10) return "DFX Canister Apprentice";
    return "DFX Novice";
  };

  // Find the first incomplete challenge
  const nextChallenge = DFX_CHALLENGES.find((c) => !completedIds.includes(c.id));

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-xl text-foreground">
      {/* Header & Level Progress */}
      <div className="flex items-start justify-between pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="size-5 text-warning" />
            <h3 className="font-semibold text-base sm:text-lg text-foreground">DFX Mastery Missions</h3>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Execute these commands in the terminal simulator to master the DFINITY Canister SDK.
          </p>
        </div>

        <button
          onClick={onResetProgress}
          className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-md bg-muted hover:bg-accent text-muted-foreground hover:text-foreground border border-border transition-colors cursor-pointer"
          title="Reset your challenge progress"
        >
          <RotateCcw className="size-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Stats Bar */}
      <div className="my-4 p-3 rounded-xl bg-muted/50 border border-border flex items-center justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
            Current Rank
          </span>
          <span className="font-bold text-sm text-warning">{getRank(progressPercent)}</span>
        </div>

        <div className="text-right">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
            Progress & XP
          </span>
          <span className="font-mono text-sm font-bold text-foreground">
            {completedIds.length} / {DFX_CHALLENGES.length} ({progressPercent}%) ·{" "}
            <span className="text-success">{earnedXP} XP</span>
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted h-2 rounded-full overflow-hidden mb-5">
        <div
          className="bg-primary h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Next Up Recommendation Card */}
      {nextChallenge && (
        <div className="mb-4 p-3 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary block">
              Up Next
            </span>
            <p className="text-xs font-semibold text-foreground">
              {nextChallenge.order}. {nextChallenge.title}
            </p>
          </div>
          <button
            onClick={() => onSelectCommand(nextChallenge.sampleCommand)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shrink-0 cursor-pointer"
          >
            <span>Run Next</span>
            <ArrowRight className="size-3" />
          </button>
        </div>
      )}

      {/* Challenges List */}
      <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
        {DFX_CHALLENGES.map((challenge, index) => {
          const isDone = completedIds.includes(challenge.id);
          const isCurrent = !isDone && nextChallenge?.id === challenge.id;

          return (
            <div
              key={challenge.id}
              className={`p-3 rounded-xl border transition-all ${
                isDone
                  ? "bg-success/5 border-success/30 text-foreground"
                  : isCurrent
                  ? "bg-card border-primary/40 shadow-sm"
                  : "bg-muted/20 border-border text-foreground"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="size-4 text-success" />
                    ) : (
                      <Circle className="size-4 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {index + 1}. {challenge.title}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-muted text-muted-foreground border border-border">
                        +{challenge.xp} XP
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onSelectCommand(challenge.sampleCommand)}
                  className={`shrink-0 flex items-center gap-1 px-2 py-1 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer ${
                    isDone
                      ? "bg-muted hover:bg-accent text-foreground border border-border"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                  title="Insert this command into the terminal"
                >
                  <span>{isDone ? "Re-run" : "Run"}</span>
                  <ArrowRight className="size-3" />
                </button>
              </div>

              {/* Code snippet suggestion */}
              <div className="mt-2 pt-2 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span className="truncate max-w-[280px] sm:max-w-[340px] text-foreground font-mono">
                  $ {challenge.sampleCommand}
                </span>
                {isDone && (
                  <span className="text-success text-[10px] uppercase font-bold tracking-wider shrink-0">
                    Mastered
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
