"use client";

import * as React from "react";
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { TerminalGlassIcon as Terminal } from "@thesvg/ui-react/terminal"
import { ChevronRightGlassIcon as ChevronRight } from "@thesvg/ui-react/chevron-right"
import { ChevronLeftGlassIcon as ChevronLeft } from "@thesvg/ui-react/chevron-left"
import { DFX_MODULE_DOCS } from "./dfx-data";
import { Button } from "@/components/ui/button";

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
          // Exclude comments from codeblock
          const currentLine = lines[i];
          if (!currentLine.trim().startsWith("#")) {
            codeLines.push(currentLine);
          }
          i++;
        }
        const fullCode = codeLines.join("\n").trim();
        const firstLineCommand = fullCode.split("\n").find((l) => l.startsWith("dfx") || l.startsWith("sh "));

        elements.push(
          <div
            key={`code-${i}`}
            className="my-5 rounded-xl overflow-hidden border border-border bg-card text-foreground shadow-sm font-mono text-xs"
          >
            <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/60 text-muted-foreground">
              <span className="font-semibold text-foreground">{lang}</span>
              <div className="flex items-center gap-2">
                {firstLineCommand && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => onRunInTerminal(firstLineCommand.trim())}
                    className="gap-1 text-success border-success/20 hover:bg-success/10 h-6 px-2"
                    title="Send command to terminal simulator"
                  >
                    <Terminal className="size-3" />
                    <span>Run</span>
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => handleCopy(fullCode)}
                  className="gap-1 h-6 px-2"
                  title="Copy code"
                >
                  {copiedCode === fullCode ? (
                    <>
                      <Check className="size-3 text-success" />
                      <span className="text-success font-sans">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      <span className="font-sans">Copy</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
            <pre className="p-4 overflow-x-auto leading-relaxed text-foreground">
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
          <h1 key={`h1-${i}`} className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-6 mb-4">
            {line.replace(/^#\s+/, "")}
          </h1>
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={`h2-${i}`} className="text-lg sm:text-xl font-semibold tracking-tight text-foreground mt-6 mb-3 pb-2 border-b border-border">
            {line.replace(/^##\s+/, "")}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={`h3-${i}`} className="text-base font-semibold text-foreground mt-5 mb-2">
            {line.replace(/^###\s+/, "")}
          </h3>
        );
      } else if (line.startsWith("---")) {
        elements.push(<hr key={`hr-${i}`} className="my-6 border-border" />);
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        elements.push(
          <li key={`li-${i}`} className="ml-5 list-disc text-sm text-foreground/90 leading-relaxed my-1">
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line.slice(2)) }} />
          </li>
        );
      } else if (line.trim().length > 0) {
        elements.push(
          <p key={`p-${i}`} className="text-sm text-foreground/90 leading-relaxed my-2.5">
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />
          </p>
        );
      }

      i++;
    }

    return elements;
  };

  // Helper for inline markdown: bold, code
  const formatInlineMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-muted border border-border text-foreground font-mono text-xs">$1</code>');
  };

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xl text-foreground">
      {/* Module Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-border text-xs font-medium">
        {DFX_MODULE_DOCS.map((doc, idx) => (
          <Button
            key={doc.id}
            variant={activeModuleIndex === idx ? "default" : "outline"}
            size="xs"
            onClick={() => setActiveModuleIndex(idx)}
            className="whitespace-nowrap"
          >
            {idx + 1}. {doc.title.split(":")[0].replace("DFX ", "")}
          </Button>
        ))}
      </div>

      {/* Module Header */}
      <div className="mt-5 mb-4">
        <span className="text-xs font-semibold text-success uppercase tracking-wider block mb-1">
          {activeDoc.eyebrow}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          {activeDoc.title}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
          {activeDoc.description}
        </p>
      </div>

      {/* Document Content */}
      <div className="prose prose-invert max-w-none">
        {renderMarkdown(activeDoc.content)}
      </div>

      {/* Next / Previous Module Navigation Footer */}
      <div className="mt-8 pt-5 border-t border-border flex items-center justify-between">
        <Button
          variant="outline"
          size="xs"
          disabled={activeModuleIndex === 0}
          onClick={() => setActiveModuleIndex((prev) => Math.max(0, prev - 1))}
          className="gap-1.5"
        >
          <ChevronLeft className="size-4" />
          <span>Previous Module</span>
        </Button>

        <span className="text-xs font-mono text-muted-foreground">
          {activeModuleIndex + 1} of {DFX_MODULE_DOCS.length}
        </span>

        <Button
          variant="outline"
          size="xs"
          disabled={activeModuleIndex === DFX_MODULE_DOCS.length - 1}
          onClick={() => setActiveModuleIndex((prev) => Math.min(DFX_MODULE_DOCS.length - 1, prev + 1))}
          className="gap-1.5"
        >
          <span>Next Module</span>
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
