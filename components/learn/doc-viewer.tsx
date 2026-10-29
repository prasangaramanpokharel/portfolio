"use client";

import * as React from "react";
import { BookOpen, Check, Copy, Terminal, ChevronRight, ChevronLeft, ArrowUpRight } from "lucide-react";
import { DFX_MODULE_DOCS, DfxModuleDoc } from "./dfx-data";

interface DocViewerProps {
  onRunInTerminal: (command: string) => void;
}

export function DocViewer({ onRunInTerminal }: DocViewerProps) {
  const [activeModuleIndex, setActiveModuleIndex] = React.useState(0);
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const activeDoc = DFX_MODULE_DOCS[activeModuleIndex];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Helper to render markdown content with interactive code blocks
  const renderMarkdown = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Code blocks
      if (line.startsWith("```")) {
        const lang = line.slice(3).trim() || "bash";
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        const fullCode = codeLines.join("\n").trim();
        const firstLineCommand = fullCode.split("\n").find((l) => l.startsWith("dfx") || l.startsWith("sh "));

        elements.push(
          <div
            key={`code-${i}`}
            className="my-5 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xl font-mono text-xs"
          >
            <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/60 text-zinc-400">
              <span className="font-semibold text-zinc-300">{lang}</span>
              <div className="flex items-center gap-2">
                {firstLineCommand && (
                  <button
                    onClick={() => onRunInTerminal(firstLineCommand.replace(/^#\s+/, "").trim())}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-colors cursor-pointer"
                    title="Send first command to terminal simulator"
                  >
                    <Terminal className="size-3" />
                    <span>Run</span>
                  </button>
                )}
                <button
                  onClick={() => handleCopy(fullCode)}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  title="Copy code"
                >
                  {copiedCode === fullCode ? (
                    <>
                      <Check className="size-3 text-emerald-400" />
                      <span className="text-emerald-400 font-sans">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      <span className="font-sans">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <pre className="p-4 overflow-x-auto leading-relaxed text-zinc-200">
              <code>{fullCode}</code>
            </pre>
          </div>
        );
        i++;
        continue;
      }

      // Headings
      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={`h1-${i}`} className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-6 mb-4">
            {line.replace(/^#\s+/, "")}
          </h1>
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={`h2-${i}`} className="text-lg sm:text-xl font-semibold tracking-tight text-white mt-6 mb-3 pb-2 border-b border-zinc-800/80">
            {line.replace(/^##\s+/, "")}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={`h3-${i}`} className="text-base font-semibold text-zinc-100 mt-5 mb-2">
            {line.replace(/^###\s+/, "")}
          </h3>
        );
      } else if (line.startsWith("---")) {
        elements.push(<hr key={`hr-${i}`} className="my-6 border-zinc-800" />);
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        elements.push(
          <li key={`li-${i}`} className="ml-5 list-disc text-sm text-zinc-300 leading-relaxed my-1">
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line.slice(2)) }} />
          </li>
        );
      } else if (line.trim().length > 0) {
        elements.push(
          <p key={`p-${i}`} className="text-sm text-zinc-300 leading-relaxed my-2.5">
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />
          </p>
        );
      }

      i++;
    }

    return elements;
  };

  // Helper for inline markdown: bold, code, links
  const formatInlineMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700/60 text-zinc-200 font-mono text-xs">$1</code>');
  };

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 shadow-xl text-zinc-100">
      {/* Module Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-zinc-800 text-xs font-medium">
        {DFX_MODULE_DOCS.map((doc, idx) => (
          <button
            key={doc.id}
            onClick={() => setActiveModuleIndex(idx)}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              activeModuleIndex === idx
                ? "bg-white text-black font-semibold shadow-sm"
                : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800"
            }`}
          >
            {idx + 1}. {doc.title.split(":")[0].replace("DFX ", "")}
          </button>
        ))}
      </div>

      {/* Module Header */}
      <div className="mt-5 mb-4">
        <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">
          {activeDoc.eyebrow}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          {activeDoc.title}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-zinc-400">
          {activeDoc.description}
        </p>
      </div>

      {/* Markdown Document Content */}
      <div className="prose prose-invert max-w-none">
        {renderMarkdown(activeDoc.content)}
      </div>

      {/* Next / Previous Module Navigation Footer */}
      <div className="mt-8 pt-5 border-t border-zinc-800 flex items-center justify-between">
        <button
          disabled={activeModuleIndex === 0}
          onClick={() => setActiveModuleIndex((prev) => Math.max(0, prev - 1))}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="size-4" />
          <span>Previous Module</span>
        </button>

        <span className="text-xs font-mono text-zinc-500">
          {activeModuleIndex + 1} of {DFX_MODULE_DOCS.length}
        </span>

        <button
          disabled={activeModuleIndex === DFX_MODULE_DOCS.length - 1}
          onClick={() => setActiveModuleIndex((prev) => Math.min(DFX_MODULE_DOCS.length - 1, prev + 1))}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <span>Next Module</span>
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
