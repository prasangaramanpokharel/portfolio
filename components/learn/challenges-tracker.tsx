"use client";

import * as React from "react";
import { CheckCircle2, Circle, Trophy, ArrowRight, RotateCcw, Zap, Sparkles } from "lucide-react";
import { DFX_CHALLENGES, DfxChallenge } from "./dfx-data";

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
  const totalXP = DFX_CHALLENGES.reduce((acc, c) => acc + c.xp, 0);
  const earnedXP = DFX_CHALLENGES.filter((c) => completedIds.includes(c.id)).reduce(
    (acc, c) => acc + c.xp,
    0
  );
  const progressPercent = Math.round((completedIds.length / DFX_CHALLENGES.length) * 100);

  const getRank = (percent: number) => {
    if (percent === 100) return "ICP Protocol Master 👑";
    if (percent >= 70) return "Senior Canister Architect 🚀";
    if (percent >= 40) return "Motoko / Rust Developer ⚡";
    if (percent >= 10) return "DFX Canister Apprentice 🛠️";
    return "DFX Novice 🌱";
  };

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-xl text-zinc-100">
      {/* Header & Level Progress */}
      <div className="flex items-start justify-between pb-4 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="size-5 text-amber-400" />
            <h3 className="font-semibold text-base sm:text-lg text-white">DFX Mastery Missions</h3>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Execute these commands in the terminal simulator to master the DFINITY Canister SDK.
          </p>
        </div>

        <button
          onClick={onResetProgress}
          className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors cursor-pointer"
          title="Reset your challenge progress"
        >
          <RotateCcw className="size-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Stats Bar */}
      <div className="my-4 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold block">
            Current Rank
          </span>
          <span className="font-bold text-sm text-amber-300">{getRank(progressPercent)}</span>
        </div>

        <div className="text-right">
          <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold block">
            Progress & XP
          </span>
          <span className="font-mono text-sm font-bold text-white">
            {completedIds.length} / {DFX_CHALLENGES.length} ({progressPercent}%) ·{" "}
            <span className="text-emerald-400">{earnedXP} XP</span>
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden mb-5">
        <div
          className="bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Challenges List */}
      <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
        {DFX_CHALLENGES.map((challenge, index) => {
          const isDone = completedIds.includes(challenge.id);

          return (
            <div
              key={challenge.id}
              className={`p-3 rounded-xl border transition-all ${
                isDone
                  ? "bg-emerald-950/20 border-emerald-500/30 text-zinc-200"
                  : "bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700 text-zinc-300"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="size-4 text-emerald-400 fill-emerald-400/20" />
                    ) : (
                      <Circle className="size-4 text-zinc-600" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white">
                        {index + 1}. {challenge.title}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                        +{challenge.xp} XP
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400 leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onSelectCommand(challenge.sampleCommand)}
                  className="shrink-0 flex items-center gap-1 px-2 py-1 text-xs font-mono font-medium rounded-md bg-white/10 hover:bg-white text-zinc-200 hover:text-black transition-colors cursor-pointer"
                  title="Insert this command into the terminal"
                >
                  <span>Run</span>
                  <ArrowRight className="size-3" />
                </button>
              </div>

              {/* Code snippet suggestion */}
              <div className="mt-2 pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="truncate max-w-[280px] sm:max-w-[340px] text-zinc-400">
                  $ {challenge.sampleCommand}
                </span>
                {isDone && (
                  <span className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider shrink-0">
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
