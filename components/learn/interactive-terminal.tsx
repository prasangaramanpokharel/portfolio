"use client";

import * as React from "react";
import { Terminal, Play, Check, Copy, ArrowRight, CheckCircle2 } from "lucide-react";
import { DFX_CHALLENGES, DfxChallenge } from "./dfx-data";

interface TerminalLine {
  id: string;
  type: "command" | "output" | "error" | "success" | "system";
  text: string;
  timestamp: string;
}

interface InteractiveTerminalProps {
  onChallengeCompleted?: (challengeId: string) => void;
  injectedCommand?: string;
  onClearInjectedCommand?: () => void;
  nextChallenge?: DfxChallenge | null;
  onRunNextChallenge?: (command: string) => void;
}

const COMMON_COMMANDS = [
  "dfx --help",
  "dfx start --background --clean",
  "dfx stop",
  "dfx new hello_world",
  "dfx build",
  "dfx deploy",
  "dfx canister call hello_world_backend greet '(\"Prasanga\")' --query",
  "dfx canister status hello_world_backend",
  "dfx identity whoami",
  "dfx identity get-principal",
  "dfx identity list",
  "dfx identity new alice",
  "dfx identity use alice",
  "dfx ledger balance",
  "dfx cycles balance --network ic",
  "dfx cycles convert --amount 1.0 --network ic",
  "dfx ping local",
  "dfx ping ic",
  "dfx killall",
  "clear",
  "help",
];

export function InteractiveTerminal({
  onChallengeCompleted,
  injectedCommand,
  onClearInjectedCommand,
  nextChallenge,
  onRunNextChallenge,
}: InteractiveTerminalProps) {
  const [inputVal, setInputVal] = React.useState("");
  const [history, setHistory] = React.useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = React.useState<number>(-1);
  const [replicaRunning, setReplicaRunning] = React.useState(false);
  const [activeIdentity, setActiveIdentity] = React.useState("default");
  const [identities, setIdentities] = React.useState<string[]>(["default", "deployer"]);
  const [projectCreated, setProjectCreated] = React.useState(false);
  const [deployed, setDeployed] = React.useState(false);
  const [cyclesBalance, setCyclesBalance] = React.useState(18.45);
  const [icpBalance, setIcpBalance] = React.useState(12.5);
  const [copied, setCopied] = React.useState(false);
  const [lastSuccessNotice, setLastSuccessNotice] = React.useState<{
    title: string;
    xp: number;
    nextCmd?: string;
    nextTitle?: string;
  } | null>(null);

  const inputRef = React.useRef<HTMLInputElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const [lines, setLines] = React.useState<TerminalLine[]>([
    {
      id: "line-welcome-1",
      type: "system",
      text: "DFINITY Canister SDK (dfx) Interactive Terminal Simulator v0.24.3",
      timestamp: new Date().toLocaleTimeString(),
    },
    {
      id: "line-welcome-2",
      type: "system",
      text: "Type 'help' or 'dfx --help' to view available commands. Press TAB for autocomplete.",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  // Handle injected command from external button clicks
  React.useEffect(() => {
    if (injectedCommand) {
      setInputVal(injectedCommand);
      if (inputRef.current) {
        inputRef.current.focus();
      }
      if (onClearInjectedCommand) {
        onClearInjectedCommand();
      }
    }
  }, [injectedCommand, onClearInjectedCommand]);

  // Auto-scroll terminal
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const addLine = (type: TerminalLine["type"], text: string) => {
    setLines((prev) => [
      ...prev,
      {
        id: `line-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        text,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const checkChallenges = (executedCmd: string) => {
    for (let i = 0; i < DFX_CHALLENGES.length; i++) {
      const challenge = DFX_CHALLENGES[i];
      if (challenge.expectedCommandPattern.test(executedCmd.trim())) {
        if (onChallengeCompleted) {
          onChallengeCompleted(challenge.id);
        }
        const nextOne = DFX_CHALLENGES[i + 1] || null;
        setLastSuccessNotice({
          title: challenge.title,
          xp: challenge.xp,
          nextCmd: nextOne ? nextOne.sampleCommand : undefined,
          nextTitle: nextOne ? nextOne.title : undefined,
        });
        break;
      }
    }
  };

  const executeCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    addLine("command", trimmed);
    checkChallenges(trimmed);

    const cmd = trimmed.toLowerCase();

    // Built-in clear
    if (cmd === "clear") {
      setLines([]);
      return;
    }

    // Help
    if (cmd === "help" || cmd === "dfx --help" || cmd === "dfx -h") {
      addLine(
        "output",
        `DFINITY Canister SDK CLI v0.24.3

USAGE:
    dfx [GLOBAL_OPTIONS] <SUBCOMMAND>

GLOBAL OPTIONS:
    -n, --network <NAME>    Target network (local, ic, playground) [default: local]
    -i, --identity <NAME>   Run as specific identity
    -v, --verbose           Print verbose RPC output
    -h, --help              Print help information
    -V, --version           Print dfx version

SUBCOMMANDS:
    start       Starts the local network replica
    stop        Stops the running local replica
    new         Creates a new project directory
    build       Builds the canisters into WebAssembly
    deploy      Deploys your canisters locally or to mainnet
    canister    Manage canisters, calls, and controllers
    identity    Manage cryptographic keys and principals
    ledger      Interact with the liquid ICP token ledger
    cycles      Manage Cycles Ledger and mint cycles
    ping        Ping an Internet Computer network boundary
    killall     Force-kill stuck replica processes`
      );
      return;
    }

    // 1. dfx start
    if (cmd.startsWith("dfx start")) {
      if (replicaRunning) {
        addLine("error", "Error: The replica is already running on 127.0.0.1:4943.");
        return;
      }
      setReplicaRunning(true);
      addLine(
        "output",
        `Running dfx start:
Using default network configuration (127.0.0.1:4943).
Replica version: 0.18.0
Starting webserver on 127.0.0.1:4943...
Network replica running in background (PID: 84920).
Dashboard: http://127.0.0.1:4943/_/dashboard`
      );
      return;
    }

    // 2. dfx stop
    if (cmd === "dfx stop" || cmd === "dfx killall") {
      if (!replicaRunning) {
        addLine("output", "No local replica was running.");
      } else {
        setReplicaRunning(false);
        addLine("output", "Stopping the local network replica... State saved. Replica stopped.");
      }
      return;
    }

    // 3. dfx new
    if (cmd.startsWith("dfx new")) {
      const parts = trimmed.split(/\s+/);
      const name = parts[2] || "hello_world";
      setProjectCreated(true);
      addLine(
        "output",
        `Creating new project "${name}"...
CREATE ${name}/dfx.json
CREATE ${name}/src/${name}_backend/main.mo
CREATE ${name}/src/${name}_frontend/src/index.html
Project scaffolded successfully.`
      );
      return;
    }

    // 4. dfx build
    if (cmd.startsWith("dfx build")) {
      addLine(
        "output",
        `Building canisters...
Compiling backend canister to WebAssembly...
Generating Candid declaration: src/declarations/backend/backend.did
Optimizing Wasm bytecode with wasm-opt...
Build completed. Wasm binary: 184.2 KiB.`
      );
      return;
    }

    // 5. dfx deploy
    if (cmd.startsWith("dfx deploy")) {
      if (!replicaRunning && !cmd.includes("--network ic")) {
        addLine(
          "error",
          "Error: Cannot connect to local replica at 127.0.0.1:4943. Run 'dfx start --background' first."
        );
        return;
      }
      setDeployed(true);
      addLine(
        "output",
        `Deploying all canisters...
Creating canister "hello_world_backend"...
Canister created with ID: bkyz2-fmaaa-aaaaa-qaaaq-cai
Installing code for canister "hello_world_backend"...
Creating canister "hello_world_frontend"...
Canister created with ID: bd3sg-teaaa-aaaaa-qaaba-cai
Installing assets into "hello_world_frontend"...
Deployed canisters:
  hello_world_backend: http://127.0.0.1:4943/?canisterId=bd3sg-teaaa-aaaaa-qaaba-cai&id=bkyz2-fmaaa-aaaaa-qaaaq-cai
  hello_world_frontend: http://127.0.0.1:4943/?canisterId=bd3sg-teaaa-aaaaa-qaaba-cai`
      );
      return;
    }

    // 6. dfx canister call
    if (cmd.startsWith("dfx canister call")) {
      if (cmd.includes("greet")) {
        const match = trimmed.match(/'\("?(.*?)"?\)'/);
        const name = match ? match[1] : "Developer";
        addLine("output", `("Hello, ${name}! Welcome to Internet Computer.")`);
        return;
      }
      addLine("output", `(record { status = 200 : nat; message = "Query executed successfully" })`);
      return;
    }

    // 7. dfx canister status
    if (cmd.startsWith("dfx canister status")) {
      const parts = trimmed.split(/\s+/);
      const name = parts[parts.length - 1] || "backend";
      addLine(
        "output",
        `Canister status for "${name}":
Status: Running
Controllers: x4z3m-5iaaa-aaaam-qaxka-cai
Memory allocation: 0
Compute allocation: 0
Freezing threshold: 2_592_000
Memory size: 2_458_102 Bytes (~2.34 MiB)
Balance: 3_142_901_234_567 Cycles (~3.14 TC)
Module hash: 0x9b46df51f98b9e27b68a419ef9d592471908d135439a6a8b167098e9b6e8287e`
      );
      return;
    }

    // 8. dfx identity whoami
    if (cmd === "dfx identity whoami") {
      addLine("output", activeIdentity);
      return;
    }

    // 9. dfx identity get-principal
    if (cmd === "dfx identity get-principal") {
      if (activeIdentity === "default") {
        addLine("output", "x4z3m-5iaaa-aaaam-qaxka-cai");
      } else if (activeIdentity === "deployer") {
        addLine("output", "2vxsx-fae-aaaaa-qaaaq-cai");
      } else {
        addLine("output", "4m6v7-wiaaa-aaaam-qa2pa-cai");
      }
      return;
    }

    // 10. dfx identity list
    if (cmd === "dfx identity list") {
      const listStr = identities
        .map((id) => (id === activeIdentity ? `${id} *` : id))
        .join("\n");
      addLine("output", listStr);
      return;
    }

    // 11. dfx identity new
    if (cmd.startsWith("dfx identity new")) {
      const parts = trimmed.split(/\s+/);
      const newName = parts[parts.length - 1];
      if (!newName || newName === "new") {
        addLine("error", "Error: Missing identity name. Syntax: dfx identity new <NAME>");
        return;
      }
      if (!identities.includes(newName)) {
        setIdentities((prev) => [...prev, newName]);
      }
      addLine(
        "output",
        `Creating identity: "${newName}".
Created identity: "${newName}".
Use "dfx identity use ${newName}" to switch context.`
      );
      return;
    }

    // 12. dfx identity use
    if (cmd.startsWith("dfx identity use")) {
      const parts = trimmed.split(/\s+/);
      const target = parts[parts.length - 1];
      if (!target || target === "use") {
        addLine("error", "Error: Missing identity name. Syntax: dfx identity use <NAME>");
        return;
      }
      if (!identities.includes(target)) {
        setIdentities((prev) => [...prev, target]);
      }
      setActiveIdentity(target);
      addLine("output", `Using identity: "${target}".`);
      return;
    }

    // 13. dfx ledger balance
    if (cmd.startsWith("dfx ledger balance")) {
      addLine("output", `${icpBalance.toFixed(4)} ICP`);
      return;
    }

    // 14. dfx cycles balance
    if (cmd.startsWith("dfx cycles balance")) {
      addLine("output", `${cyclesBalance.toFixed(3)} TC (trillion cycles)`);
      return;
    }

    // 15. dfx cycles convert
    if (cmd.startsWith("dfx cycles convert")) {
      const amountMatch = trimmed.match(/--amount\s+([0-9.]+)/);
      const amount = amountMatch ? parseFloat(amountMatch[1]) : 1.0;
      if (icpBalance < amount) {
        addLine("error", `Error: Insufficient ICP balance (${icpBalance} ICP available).`);
        return;
      }
      setIcpBalance((prev) => Math.max(0, prev - amount));
      const mintedTC = amount * 0.985;
      setCyclesBalance((prev) => prev + mintedTC);
      addLine(
        "output",
        `Transferring ${amount.toFixed(4)} ICP to Cycles Minting Canister (CMC)...
Burned ${amount.toFixed(4)} ICP in block 8,421,992.
Minted ${(mintedTC * 1000000000000).toLocaleString()} cycles into your Cycles Ledger account.`
      );
      return;
    }

    // 16. dfx ping
    if (cmd.startsWith("dfx ping")) {
      addLine(
        "output",
        `{
  "ic_api_version": "0.18.0",
  "impl_version": "0.24.3",
  "replica_health_status": "healthy"
}`
      );
      return;
    }

    // Fallback unknown
    addLine(
      "error",
      `dfx: command not recognized: "${trimmed}". Type 'help' or 'dfx --help' for available commands.`
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(inputVal);
      setInputVal("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex + 1;
        if (nextIdx < history.length) {
          setHistoryIndex(nextIdx);
          setInputVal(history[history.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = inputVal.trim();
      const match = COMMON_COMMANDS.find((c) => c.startsWith(current));
      if (match) {
        setInputVal(match);
      }
    }
  };

  const handleCopyLogs = () => {
    const raw = lines.map((l) => l.text).join("\n");
    navigator.clipboard.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex flex-col rounded-2xl overflow-hidden border border-border bg-card text-foreground shadow-2xl font-mono text-xs sm:text-sm">
      {/* Terminal Title Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-muted/60 border-b border-border select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-destructive/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-warning/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-success/80 inline-block" />
          </div>
          <div className="flex items-center gap-2 ml-2 text-muted-foreground text-xs">
            <Terminal className="size-3.5 text-muted-foreground" />
            <span className="font-semibold text-foreground">dfx-cli-simulator</span>
            <span className="hidden sm:inline text-muted-foreground">·</span>
            <span className="hidden sm:inline text-muted-foreground">~/icp/sandbox</span>
          </div>
        </div>

        {/* Runtime Status Badges */}
        <div className="flex items-center gap-2 mt-1 sm:mt-0">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${
              replicaRunning
                ? "bg-success/10 border-success/30 text-success"
                : "bg-muted border-border text-muted-foreground"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                replicaRunning ? "bg-success animate-pulse" : "bg-muted-foreground"
              }`}
            />
            {replicaRunning ? "Replica Active" : "Replica Off"}
          </span>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-muted border border-border text-foreground">
            ID: <span className="text-warning font-semibold">{activeIdentity}</span>
          </span>

          <button
            onClick={handleCopyLogs}
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            title="Copy terminal session"
          >
            {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          </button>
        </div>
      </div>

      {/* Terminal Output Area */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[360px] sm:h-[420px] overflow-y-auto p-4 space-y-2 cursor-text bg-card font-mono"
      >
        {lines.map((line) => (
          <div key={line.id} className="leading-relaxed whitespace-pre-wrap break-all">
            {line.type === "command" && (
              <div className="flex items-center gap-1.5 font-medium text-foreground">
                <span className="text-muted-foreground select-none">{activeIdentity}@icp-sandbox:~$</span>
                <span>{line.text}</span>
              </div>
            )}
            {line.type === "system" && (
              <span className="text-muted-foreground italic">{line.text}</span>
            )}
            {line.type === "output" && (
              <span className="text-foreground/90">{line.text}</span>
            )}
            {line.type === "success" && (
              <span className="text-foreground/90">{line.text}</span>
            )}
            {line.type === "error" && (
              <span className="text-destructive font-medium">{line.text}</span>
            )}
          </div>
        ))}
      </div>

      {/* Challenge Completed Quick-Next Bar */}
      {lastSuccessNotice && lastSuccessNotice.nextCmd && (
        <div className="flex items-center justify-between px-4 py-2 bg-muted/60 border-t border-border text-xs">
          <div className="flex items-center gap-2 text-foreground font-medium">
            <CheckCircle2 className="size-3.5 text-success" />
            <span>{lastSuccessNotice.title} Completed!</span>
            <span className="text-muted-foreground text-[11px] hidden sm:inline">+{lastSuccessNotice.xp} XP</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (lastSuccessNotice.nextCmd) {
                setInputVal(lastSuccessNotice.nextCmd);
                executeCommand(lastSuccessNotice.nextCmd);
                if (onRunNextChallenge) {
                  onRunNextChallenge(lastSuccessNotice.nextCmd);
                }
              }
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <span>Next: Run Challenge →</span>
          </button>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(inputVal);
          setInputVal("");
        }}
        className="flex items-center gap-2 px-4 py-2.5 bg-muted/40 border-t border-border"
      >
        <span className="text-muted-foreground font-semibold select-none">$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type dfx command (e.g. dfx start --background, dfx deploy)..."
          className="flex-1 bg-transparent text-foreground focus:outline-none placeholder:text-muted-foreground text-xs sm:text-sm"
          autoFocus
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-colors cursor-pointer"
        >
          <Play className="size-3 fill-current" />
          <span>Run</span>
        </button>
      </form>

      {/* Quick Command Suggestions Tray */}
      <div className="flex items-center gap-1.5 px-4 py-2 bg-muted/20 border-t border-border overflow-x-auto text-[11px] text-muted-foreground">
        <span className="text-muted-foreground shrink-0 font-medium">Quick run:</span>
        {[
          "dfx start --background",
          "dfx new my_app",
          "dfx deploy",
          "dfx identity get-principal",
          "dfx cycles balance",
          "clear",
        ].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              setInputVal(cmd);
              executeCommand(cmd);
            }}
            className="px-2 py-0.5 rounded bg-muted hover:bg-accent text-foreground border border-border transition-colors shrink-0 cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
