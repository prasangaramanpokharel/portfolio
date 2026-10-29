"use client";

import * as React from "react";
import { Terminal, Play, RotateCcw, Copy, Check, Sparkles, CheckCircle2 } from "lucide-react";
import { DFX_CHALLENGES } from "./dfx-data";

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

  const inputRef = React.useRef<HTMLInputElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const [lines, setLines] = React.useState<TerminalLine[]>([
    {
      id: "line-welcome-1",
      type: "system",
      text: "⚡ DFINITY Canister SDK (dfx) Interactive Terminal Simulator v0.24.3",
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
        id: `line-${Date.now()}-${Math.random()}`,
        type,
        text,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const handleCopyLogs = () => {
    const fullLog = lines.map((l) => (l.type === "command" ? `$ ${l.text}` : l.text)).join("\n");
    navigator.clipboard.writeText(fullLog);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    // Add to history
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    // Print command prompt line
    addLine("command", `${activeIdentity}@icp-dev:~$ ${trimmed}`);

    // Check challenge completion
    for (const challenge of DFX_CHALLENGES) {
      if (challenge.expectedCommandPattern.test(trimmed)) {
        if (onChallengeCompleted) {
          onChallengeCompleted(challenge.id);
        }
      }
    }

    // Command parser & simulated replies
    const cmd = trimmed.toLowerCase();

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd === "help") {
      addLine(
        "output",
        `DFX Simulator Commands:
  • dfx start [--background] [--clean]  - Boot local replica
  • dfx stop / dfx killall              - Stop local replica
  • dfx new <name>                      - Create new project
  • dfx build                           - Compile WebAssembly
  • dfx deploy [--network ic]           - Deploy canisters
  • dfx canister call <c> <m> '<args>'  - Call Candid method
  • dfx canister status <canister>      - Check memory & cycles
  • dfx identity whoami / get-principal - Inspect credentials
  • dfx identity new <name> / use <name>- Switch identities
  • dfx cycles balance / convert        - Token economics & CMC
  • clear                               - Clear screen`
      );
      return;
    }

    if (cmd === "dfx" || cmd === "dfx --help" || cmd === "dfx -h") {
      addLine(
        "output",
        `The DFINITY Canister SDK CLI toolchain.

USAGE:
    dfx [GLOBAL_OPTIONS] <SUBCOMMAND>

GLOBAL OPTIONS:
    -n, --network <NAME>    Target network (local, ic, playground) [default: local]
    -i, --identity <NAME>   Run as specific identity without global switch
    -v, --verbose           Print verbose RPC debug messages
    -h, --help              Print help information
    -V, --version           Print dfx version (0.24.3)

SUBCOMMANDS:
    start       Starts the local network replica
    stop        Stops the running local replica
    new         Creates a new project directory
    build       Builds the canisters into WebAssembly
    deploy      Deploys your canisters locally or to mainnet
    canister    Manage canisters, calls, and controllers
    identity    Manage cryptographic keys and principals
    ledger      Interact with the liquid ICP token ledger
    cycles      Manage Cycles Ledger and mint cycles via CMC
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
        "success",
        `Running dfx start:
Using default network configuration (127.0.0.1:4943).
Replica version: 0.18.0
Starting webserver on 127.0.0.1:4943...
Network replica running in background (PID: ${Math.floor(Math.random() * 80000 + 10000)}).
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
        "success",
        `Creating new project "${name}"...
CREATE ${name}/dfx.json
CREATE ${name}/src/${name}_backend/main.mo
CREATE ${name}/src/${name}_frontend/src/index.html
Project scaffolded successfully! Run "cd ${name} && dfx deploy" to launch.`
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
Build completed! Wasm binary: 184.2 KiB.`
      );
      return;
    }

    // 5. dfx deploy
    if (cmd.startsWith("dfx deploy")) {
      if (!replicaRunning && !cmd.includes("--network ic")) {
        addLine("error", "Error: Local replica is not running! Run 'dfx start --background' first.");
        return;
      }
      setDeployed(true);
      const isIc = cmd.includes("--network ic");
      const netLabel = isIc ? "ic (Mainnet)" : "local (127.0.0.1:4943)";
      addLine(
        "success",
        `Deploying all canisters to ${netLabel}...
Creating canister "hello_world_backend"...
Canister created: bkyz2-fmaaa-aaaaa-qaaaq-cai
Installing Wasm module...
Creating canister "hello_world_frontend"...
Canister created: bd3sg-teaaa-aaaaa-qaaba-cai
Installing frontend assets...
Deployment complete!
  Candid UI: http://127.0.0.1:4943/?canisterId=bd3sg-teaaa-aaaaa-qaaba-cai&id=bkyz2-fmaaa-aaaaa-qaaaq-cai`
      );
      return;
    }

    // 6. dfx canister call
    if (cmd.startsWith("dfx canister call")) {
      const match = trimmed.match(/dfx\s+canister\s+call\s+(\w+)\s+(\w+)(?:\s+'(.*?)')?/);
      if (match) {
        const canister = match[1];
        const method = match[2];
        const args = match[3] || "";
        const cleanArg = args.replace(/[()"]/g, "") || "Developer";
        addLine("success", `(${JSON.stringify(`Hello, ${cleanArg}! Method [${method}] called successfully on ${canister}.`)})`);
      } else {
        addLine("output", `("Method executed successfully.")`);
      }
      return;
    }

    // 7. dfx canister status
    if (cmd.startsWith("dfx canister status") || cmd.startsWith("dfx canister --network")) {
      addLine(
        "output",
        `Canister status: Running
Controllers: x4z3m-5iaaa-aaaam-qaxka-cai
Memory allocation: 0 (Dynamic)
Memory size: 2_458_102 Bytes (~2.34 MiB)
Balance: 3_142_901_234_567 Cycles (~3.14 TC)
Freezing threshold: 2_592_000 seconds
Module hash: 0x9b46df51f98b9e...e27b68`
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
      addLine("success", `x4z3m-5iaaa-aaaam-qaxka-cai`);
      return;
    }

    // 10. dfx identity list
    if (cmd === "dfx identity list") {
      const listStr = identities
        .map((id) => (id === activeIdentity ? `* ${id}` : `  ${id}`))
        .join("\n");
      addLine("output", listStr);
      return;
    }

    // 11. dfx identity new
    if (cmd.startsWith("dfx identity new")) {
      const parts = trimmed.split(/\s+/);
      const newName = parts[3] || "new_user";
      if (identities.includes(newName)) {
        addLine("error", `Error: Identity "${newName}" already exists.`);
        return;
      }
      setIdentities((prev) => [...prev, newName]);
      addLine("success", `Created identity: "${newName}". Use "dfx identity use ${newName}" to activate.`);
      return;
    }

    // 12. dfx identity use
    if (cmd.startsWith("dfx identity use")) {
      const parts = trimmed.split(/\s+/);
      const target = parts[3];
      if (!target || !identities.includes(target)) {
        addLine("error", `Error: Identity "${target}" not found. Run 'dfx identity list' to see available.`);
        return;
      }
      setActiveIdentity(target);
      addLine("success", `Using identity: "${target}".`);
      return;
    }

    // 13. dfx ledger balance
    if (cmd.startsWith("dfx ledger balance")) {
      addLine("output", `${icpBalance.toFixed(8)} ICP`);
      return;
    }

    // 14. dfx cycles balance
    if (cmd.startsWith("dfx cycles balance")) {
      addLine("output", `${cyclesBalance.toFixed(3)} TC (Trillion Cycles)`);
      return;
    }

    // 15. dfx cycles convert
    if (cmd.startsWith("dfx cycles convert")) {
      const match = trimmed.match(/--amount\s+([0-9.]+)/);
      const amt = match ? parseFloat(match[1]) : 1.0;
      if (icpBalance < amt) {
        addLine("error", `Error: Insufficient ICP balance (${icpBalance} ICP).`);
        return;
      }
      setIcpBalance((prev) => prev - amt);
      const mintedTC = amt * 3.42;
      setCyclesBalance((prev) => prev + mintedTC);
      addLine(
        "success",
        `Converted ${amt.toFixed(8)} ICP to cycles via CMC.
Minted ${mintedTC.toFixed(3)} Trillion Cycles to identity "${activeIdentity}".
New Cycles balance: ${(cyclesBalance + mintedTC).toFixed(3)} TC.`
      );
      return;
    }

    // 16. dfx ping
    if (cmd.startsWith("dfx ping")) {
      addLine(
        "output",
        `{
  "ic_api_version": "0.18.0",
  "impl_version": "0.9.3",
  "replica_health_status": "healthy"
}`
      );
      return;
    }

    // Fallback unknown
    addLine("error", `dfx: command not recognized: "${trimmed}". Type 'help' or 'dfx --help' for a list of valid commands.`);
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

  return (
    <div className="relative flex flex-col rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl font-mono text-xs sm:text-sm">
      {/* Terminal Title Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block hover:opacity-80 transition-opacity cursor-pointer" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block hover:opacity-80 transition-opacity cursor-pointer" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block hover:opacity-80 transition-opacity cursor-pointer" />
          </div>
          <div className="flex items-center gap-2 ml-2 text-zinc-400 text-xs">
            <Terminal className="size-3.5 text-zinc-400" />
            <span className="font-semibold text-zinc-300">dfx-cli-simulator</span>
            <span className="hidden sm:inline text-zinc-500">·</span>
            <span className="hidden sm:inline text-zinc-400">~/icp/canisters</span>
          </div>
        </div>

        {/* Runtime Status Badges */}
        <div className="flex items-center gap-2 mt-1 sm:mt-0">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${
              replicaRunning
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-zinc-800/80 border-zinc-700/60 text-zinc-400"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${replicaRunning ? "bg-emerald-400 animate-pulse" : "bg-zinc-500"}`} />
            {replicaRunning ? "Replica Active" : "Replica Off"}
          </span>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800/80 border border-zinc-700/60 text-zinc-300">
            ID: <span className="text-amber-300 font-semibold">{activeIdentity}</span>
          </span>

          <button
            onClick={handleCopyLogs}
            className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title="Copy terminal session"
          >
            {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
          </button>
        </div>
      </div>

      {/* Terminal Output Area */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[360px] sm:h-[420px] overflow-y-auto p-4 space-y-2 selection:bg-purple-500/30 cursor-text"
      >
        {lines.map((line) => (
          <div key={line.id} className="leading-relaxed whitespace-pre-wrap break-all">
            {line.type === "command" && (
              <span className="font-semibold text-emerald-400">{line.text}</span>
            )}
            {line.type === "system" && (
              <span className="text-zinc-500 italic">{line.text}</span>
            )}
            {line.type === "output" && (
              <span className="text-zinc-300">{line.text}</span>
            )}
            {line.type === "success" && (
              <span className="text-emerald-300 font-medium">{line.text}</span>
            )}
            {line.type === "error" && (
              <span className="text-red-400 font-medium">{line.text}</span>
            )}
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(inputVal);
          setInputVal("");
        }}
        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border-t border-zinc-800"
      >
        <span className="text-emerald-400 font-semibold select-none">$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type dfx command (e.g. dfx start --background, dfx deploy)..."
          className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-zinc-600 text-xs sm:text-sm"
          autoFocus
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          <Play className="size-3 fill-current" />
          <span>Run</span>
        </button>
      </form>

      {/* Quick Command Suggestions Tray */}
      <div className="flex items-center gap-1.5 px-4 py-2 bg-zinc-950 border-t border-zinc-800/60 overflow-x-auto text-[11px] text-zinc-400">
        <span className="text-zinc-500 shrink-0">Quick run:</span>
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
            className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors shrink-0 cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
