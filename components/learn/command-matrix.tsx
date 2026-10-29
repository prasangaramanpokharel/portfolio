"use client";

import * as React from "react";
import { Search, Copy, Check, Terminal } from "lucide-react";
import { DFX_COMMAND_MATRIX, DfxCommandItem } from "./dfx-data";

interface CommandMatrixProps {
  onRunInTerminal: (command: string) => void;
}

const CATEGORIES = [
  "All",
  "Project Lifecycle",
  "Canister Management",
  "Identity & Auth",
  "Ledger & Cycles",
  "Network & Diagnostics",
] as const;

export function CommandMatrix({ onRunInTerminal }: CommandMatrixProps) {
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [copiedCmd, setCopiedCmd] = React.useState<string | null>(null);

  const filteredCommands = React.useMemo(() => {
    return DFX_COMMAND_MATRIX.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = search.toLowerCase();
      const matchesQuery =
        item.command.toLowerCase().includes(q) ||
        item.syntax.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [search, selectedCategory]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xl text-foreground">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-border">
        <div>
          <h3 className="text-lg font-bold text-foreground tracking-tight">
            DFX Master Command Matrix
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Searchable command reference across all lifecycle stages and subnet operations.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search commands, flags, syntax..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-border bg-muted/50 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-3 border-b border-border text-xs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                : "bg-muted text-muted-foreground hover:text-foreground hover:bg-accent border border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Commands Table / Cards */}
      <div className="mt-4 space-y-3">
        {filteredCommands.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground text-sm">
            No matching DFX commands found for "{search}".
          </div>
        ) : (
          filteredCommands.map((item, idx) => (
            <div
              key={`${item.command}-${idx}`}
              className="p-4 rounded-xl border border-border bg-muted/20 hover:border-primary/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs sm:text-sm font-bold text-success">
                    {item.command}
                  </span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <div className="font-mono text-xs text-foreground bg-muted/80 px-2.5 py-1 rounded border border-border inline-block">
                  <span className="text-muted-foreground">$</span> {item.syntax}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <button
                  onClick={() => onRunInTerminal(item.example)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-success/10 hover:bg-success/20 text-success border border-success/30 transition-colors cursor-pointer"
                  title="Run example in terminal"
                >
                  <Terminal className="size-3.5" />
                  <span>Try It</span>
                </button>
                <button
                  onClick={() => handleCopy(item.example)}
                  className="p-1.5 rounded-lg bg-muted hover:bg-accent text-foreground transition-colors cursor-pointer border border-border"
                  title="Copy command"
                >
                  {copiedCmd === item.example ? (
                    <Check className="size-3.5 text-success" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
