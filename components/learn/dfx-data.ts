export interface DfxChallenge {
  id: string;
  order: number;
  title: string;
  category: 'Lifecycle' | 'Canisters' | 'Identity' | 'Economics';
  description: string;
  expectedCommandPattern: RegExp;
  sampleCommand: string;
  hint: string;
  simulatedOutput: string;
  xp: number;
  explanation: string;
}

export interface DfxCommandItem {
  command: string;
  subcommand?: string;
  syntax: string;
  category: 'Project Lifecycle' | 'Canister Management' | 'Identity & Auth' | 'Ledger & Cycles' | 'Network & Diagnostics';
  description: string;
  example: string;
  flags?: string[];
}

export interface DfxModuleDoc {
  id: string;
  title: string;
  eyebrow: string;
  order: number;
  description: string;
  slug: string;
  content: string;
}

export const DFX_CHALLENGES: DfxChallenge[] = [
  {
    id: 'start-replica',
    order: 1,
    title: 'Boot the Local IC Network Replica',
    category: 'Lifecycle',
    description: 'Start the in-memory Internet Computer consensus network replica in the background with a clean state.',
    expectedCommandPattern: /^dfx\s+start(\s+--background)?(\s+--clean)?$/,
    sampleCommand: 'dfx start --background --clean',
    hint: 'Execute dfx start with background and clean flags.',
    simulatedOutput: `Running dfx start:
Using default network configuration (127.0.0.1:4943).
Replica version: 0.18.0
Starting webserver on 127.0.0.1:4943...
Network replica initialized and running in background (PID: 84920).
Dashboard available at: http://127.0.0.1:4943/_/dashboard`,
    xp: 50,
    explanation: 'dfx start initiates the local replica simulator running consensus, execution, and state persistence on port 4943.',
  },
  {
    id: 'create-project',
    order: 2,
    title: 'Scaffold a Canister Project',
    category: 'Lifecycle',
    description: 'Create a new Internet Computer starter project pre-configured with dfx.json and templates.',
    expectedCommandPattern: /^dfx\s+new\s+([a-zA-Z0-9_-]+)/,
    sampleCommand: 'dfx new hello_world',
    hint: 'Execute dfx new followed by a project name.',
    simulatedOutput: `Creating new project "hello_world"...
CREATE hello_world/dfx.json
CREATE hello_world/package.json
CREATE hello_world/README.md
CREATE hello_world/src/hello_world_backend/main.mo
CREATE hello_world/src/hello_world_frontend/src/index.html
Project scaffolded successfully.`,
    xp: 75,
    explanation: 'dfx new creates a standard directory structure configured with dfx.json, defining backend and frontend canisters.',
  },
  {
    id: 'get-principal',
    order: 3,
    title: 'Inspect Cryptographic Principal ID',
    category: 'Identity',
    description: 'Query active cryptographic identity to retrieve 27-character public Principal ID address.',
    expectedCommandPattern: /^dfx\s+identity\s+get-principal$/,
    sampleCommand: 'dfx identity get-principal',
    hint: 'Execute dfx identity get-principal to display active address.',
    simulatedOutput: `x4z3m-5iaaa-aaaam-qaxka-cai`,
    xp: 60,
    explanation: 'A principal is the public Base32 cryptographic representation of your identity, used for access control and canister ownership.',
  },
  {
    id: 'build-wasm',
    order: 4,
    title: 'Compile Canister to WebAssembly',
    category: 'Lifecycle',
    description: 'Compile smart contract logic into deterministic WebAssembly bytecode and generate Candid interface definitions.',
    expectedCommandPattern: /^dfx\s+build(\s+--all)?(\s+[a-zA-Z0-9_-]+)?$/,
    sampleCommand: 'dfx build',
    hint: 'Execute dfx build to compile all canisters defined in dfx.json.',
    simulatedOutput: `Building canisters...
Compiling canister "hello_world_backend"...
Generating Candid interface declaration at src/declarations/hello_world_backend/hello_world_backend.did...
Optimizing WebAssembly module...
Wasm size: 184.2 KiB
Building frontend assets...
Build complete. Output located at .dfx/local/canisters/`,
    xp: 80,
    explanation: 'dfx build compiles source code into .wasm, extracts .did Candid definitions, and runs wasm-opt for bytecode optimization.',
  },
  {
    id: 'deploy-local',
    order: 5,
    title: 'Deploy Canister to Local Network',
    category: 'Lifecycle',
    description: 'Allocate unique canister IDs, install WebAssembly bytecode, and launch Candid web interfaces.',
    expectedCommandPattern: /^dfx\s+deploy(\s+--network\s+[a-zA-Z0-9_-]+)?(\s+[a-zA-Z0-9_-]+)?$/,
    sampleCommand: 'dfx deploy',
    hint: 'Execute dfx deploy to build and install canisters locally.',
    simulatedOutput: `Deploying all canisters...
Creating canister "hello_world_backend"...
"hello_world_backend" canister created with canister id: bkyz2-fmaaa-aaaaa-qaaaq-cai
Installing code for canister "hello_world_backend"...
Creating canister "hello_world_frontend"...
"hello_world_frontend" canister created with canister id: bd3sg-teaaa-aaaaa-qaaba-cai
Installing assets into "hello_world_frontend"...
Deployed canisters:
  hello_world_backend: http://127.0.0.1:4943/?canisterId=bd3sg-teaaa-aaaaa-qaaba-cai&id=bkyz2-fmaaa-aaaaa-qaaaq-cai
  hello_world_frontend: http://127.0.0.1:4943/?canisterId=bd3sg-teaaa-aaaaa-qaaba-cai`,
    xp: 100,
    explanation: 'dfx deploy orchestrates canister creation, cycle provisioning, code installation, and generates local Candid UI endpoints.',
  },
  {
    id: 'call-canister',
    order: 6,
    title: 'Invoke Candid Query Method',
    category: 'Canisters',
    description: 'Call a public canister function using Candid text format to pass arguments and receive structured data.',
    expectedCommandPattern: /^dfx\s+canister\s+call\s+([a-zA-Z0-9_-]+)\s+([a-zA-Z0-9_-]+)\s+'\((.*?)\)'/,
    sampleCommand: `dfx canister call hello_world_backend greet '("Prasanga")' --query`,
    hint: 'Execute dfx canister call with canister name, method name, and arguments.',
    simulatedOutput: `("Hello, Prasanga! Welcome to Internet Computer.")`,
    xp: 110,
    explanation: 'Query calls execute across an individual node in ~100ms without modifying state, returning serializable Candid tuples.',
  },
  {
    id: 'canister-status',
    order: 7,
    title: 'Inspect Canister Health & Cycles',
    category: 'Canisters',
    description: 'Inspect runtime status, memory consumption, controllers, and remaining cycle reserves for a canister.',
    expectedCommandPattern: /^dfx\s+canister(\s+--network\s+[a-zA-Z0-9_-]+)?\s+status\s+([a-zA-Z0-9_-]+)/,
    sampleCommand: 'dfx canister status hello_world_backend',
    hint: 'Execute dfx canister status followed by canister name.',
    simulatedOutput: `Canister status: Running
Controllers: x4z3m-5iaaa-aaaam-qaxka-cai
Memory allocation: 0
Compute allocation: 0
Freezing threshold: 2_592_000
Memory size: 2_458_102 Bytes (~2.34 MiB)
Balance: 3_142_901_234_567 Cycles (~3.14 TC)
Module hash: 0x9b46df51f98b9e27b68a419ef9d592471908d135439a6a8b167098e9b6e8287e`,
    xp: 90,
    explanation: 'dfx canister status queries the management canister to report controller rights, memory size, and burn runway.',
  },
  {
    id: 'create-identity',
    order: 8,
    title: 'Generate New Cryptographic Identity',
    category: 'Identity',
    description: 'Create a dedicated signing identity for production deploys or multi-party access control testing.',
    expectedCommandPattern: /^dfx\s+identity\s+new(\s+--storage-mode\s+[a-zA-Z0-9_-]+)?\s+([a-zA-Z0-9_-]+)/,
    sampleCommand: 'dfx identity new deployer --storage-mode plaintext',
    hint: 'Execute dfx identity new with an identity name.',
    simulatedOutput: `Creating identity: "deployer".
Created identity: "deployer".
Use "dfx identity use deployer" to switch active signing context.`,
    xp: 70,
    explanation: 'dfx identity new generates a fresh Ed25519 or Secp256k1 keypair stored under ~/.config/dfx/identity/.',
  },
  {
    id: 'cycles-balance',
    order: 9,
    title: 'Query Cycles Ledger Balance',
    category: 'Economics',
    description: 'Check available computation cycles balance on the official Cycles Ledger canister.',
    expectedCommandPattern: /^dfx\s+cycles(\s+--network\s+[a-zA-Z0-9_-]+)?\s+balance/,
    sampleCommand: 'dfx cycles balance --network ic',
    hint: 'Execute dfx cycles balance with network flag.',
    simulatedOutput: `18.452 TC (trillion cycles)`,
    xp: 85,
    explanation: 'The Cycles Ledger tracks cycle tokens holding purchasing power pegged to the IMF SDR basket.',
  },
  {
    id: 'stop-replica',
    order: 10,
    title: 'Shut Down Local Network Replica',
    category: 'Lifecycle',
    description: 'Gracefully terminate running background replica processes and flush state to disk.',
    expectedCommandPattern: /^dfx\s+(stop|killall)$/,
    sampleCommand: 'dfx stop',
    hint: 'Execute dfx stop to cleanly stop the replica.',
    simulatedOutput: `Stopping the local network replica...
Sending SIGTERM to process 84920...
State flushed to .dfx/local/state/
Network replica stopped successfully.`,
    xp: 50,
    explanation: 'dfx stop gracefully terminates replica processes, freeing port 4943 and ensuring clean state serialization.',
  },
];

export const DFX_COMMAND_MATRIX: DfxCommandItem[] = [
  {
    command: 'dfx start',
    syntax: 'dfx start [OPTIONS]',
    category: 'Project Lifecycle',
    description: 'Starts the local Internet Computer replica network simulator.',
    example: 'dfx start --background --clean',
    flags: ['--background', '--clean', '--host <ADDR>', '--emulator'],
  },
  {
    command: 'dfx stop',
    syntax: 'dfx stop',
    category: 'Project Lifecycle',
    description: 'Gracefully shuts down the running local network replica.',
    example: 'dfx stop',
  },
  {
    command: 'dfx new',
    syntax: 'dfx new [OPTIONS] <PROJECT_NAME>',
    category: 'Project Lifecycle',
    description: 'Scaffolds a new canister project with templates and dfx.json.',
    example: 'dfx new my_app --no-frontend --type rust',
    flags: ['--type <motoko|rust>', '--no-frontend', '--frontend'],
  },
  {
    command: 'dfx build',
    syntax: 'dfx build [OPTIONS] [CANISTER_NAME]',
    category: 'Project Lifecycle',
    description: 'Compiles source code into WebAssembly and generates Candid IDL bindings.',
    example: 'dfx build --all',
    flags: ['--all', '--network <NAME>', '--check'],
  },
  {
    command: 'dfx deploy',
    syntax: 'dfx deploy [OPTIONS] [CANISTER_NAME]',
    category: 'Project Lifecycle',
    description: 'Builds, creates, allocates cycles, and deploys canisters to local or mainnet.',
    example: 'dfx deploy --network ic --with-cycles 100000000000',
    flags: ['--network <local|ic>', '--with-cycles <CYCLES>', '--upgrade-unchanged', '--mode <install|reinstall|upgrade>'],
  },
  {
    command: 'dfx canister call',
    syntax: 'dfx canister call [OPTIONS] <CANISTER> <METHOD> [ARGUMENTS]',
    category: 'Canister Management',
    description: 'Invokes a public query or update function on a canister using Candid syntax.',
    example: `dfx canister call backend getUser '(42 : nat)' --query`,
    flags: ['--query', '--update', '--output <idl|raw>', '--network <NAME>'],
  },
  {
    command: 'dfx canister status',
    syntax: 'dfx canister status [OPTIONS] <CANISTER>',
    category: 'Canister Management',
    description: 'Queries controllers, memory footprint, status, and cycles balance.',
    example: 'dfx canister status backend --network ic',
    flags: ['--network <NAME>'],
  },
  {
    command: 'dfx canister update-settings',
    syntax: 'dfx canister update-settings [OPTIONS] <CANISTER>',
    category: 'Canister Management',
    description: 'Updates controllers, compute allocation, memory allocation, and freezing threshold.',
    example: 'dfx canister update-settings backend --add-controller 2vxsx-fae',
    flags: ['--add-controller <PRINCIPAL>', '--set-controller <PRINCIPAL>', '--memory-allocation <SIZE>'],
  },
  {
    command: 'dfx identity whoami',
    syntax: 'dfx identity whoami',
    category: 'Identity & Auth',
    description: 'Displays the name of the currently active cryptographic identity.',
    example: 'dfx identity whoami',
  },
  {
    command: 'dfx identity get-principal',
    syntax: 'dfx identity get-principal',
    category: 'Identity & Auth',
    description: 'Prints the public 27-character Principal ID of the active identity.',
    example: 'dfx identity get-principal',
  },
  {
    command: 'dfx identity new',
    syntax: 'dfx identity new [OPTIONS] <NAME>',
    category: 'Identity & Auth',
    description: 'Generates a new cryptographic keypair identity with password protection.',
    example: 'dfx identity new alice --storage-mode plaintext',
    flags: ['--storage-mode <keyring|password-protected|plaintext>', '--disable-encryption'],
  },
  {
    command: 'dfx identity use',
    syntax: 'dfx identity use <NAME>',
    category: 'Identity & Auth',
    description: 'Switches the active global signing identity to a specified keypair.',
    example: 'dfx identity use alice',
  },
  {
    command: 'dfx ledger balance',
    syntax: 'dfx ledger balance [OPTIONS]',
    category: 'Ledger & Cycles',
    description: 'Queries liquid ICP token balance from the ICP Ledger canister.',
    example: 'dfx ledger balance --network ic',
    flags: ['--network <NAME>', '--subaccount <HEX>'],
  },
  {
    command: 'dfx cycles balance',
    syntax: 'dfx cycles balance [OPTIONS]',
    category: 'Ledger & Cycles',
    description: 'Queries available balance on the official Cycles Ledger.',
    example: 'dfx cycles balance --network ic',
    flags: ['--network <NAME>'],
  },
  {
    command: 'dfx cycles convert',
    syntax: 'dfx cycles convert [OPTIONS] --amount <ICP>',
    category: 'Ledger & Cycles',
    description: 'Burns ICP tokens to mint cycles via the Cycles Minting Canister (CMC).',
    example: 'dfx cycles convert --amount 2.5 --network ic',
    flags: ['--amount <ICP>', '--network <NAME>'],
  },
  {
    command: 'dfx cycles top-up',
    syntax: 'dfx cycles top-up [OPTIONS] <CYCLES_AMOUNT> <CANISTER>',
    category: 'Ledger & Cycles',
    description: 'Transfers cycles from your balance directly into a target canister fuel reserve.',
    example: 'dfx cycles top-up 5000000000000 backend --network ic',
    flags: ['--network <NAME>'],
  },
  {
    command: 'dfx ping',
    syntax: 'dfx ping [NETWORK]',
    category: 'Network & Diagnostics',
    description: 'Pings a replica or mainnet boundary node and returns API status metadata.',
    example: 'dfx ping ic',
  },
  {
    command: 'dfx killall',
    syntax: 'dfx killall',
    category: 'Network & Diagnostics',
    description: 'Forcefully terminates all orphaned dfx and replica background processes.',
    example: 'dfx killall',
  },
];

export const DFX_MODULE_DOCS: DfxModuleDoc[] = [
  {
    id: 'overview',
    title: 'DFX Canister SDK Learning Hub',
    eyebrow: 'Module 1 • Hub Overview',
    order: 0,
    slug: 'index',
    description: 'Master the DFINITY Canister SDK (dfx) — complete interactive tutorials, CLI command reference, Candid parameter guides, and token economics.',
    content: `# DFX Canister SDK Learning Hub

Welcome to the DFX Interactive Learning Environment. This platform provides terminal simulations and reference documentation for smart contract development on the Internet Computer (ICP).

---

## Learning Structure

\`\`\`
  1. Introduction       ──>  2. Installation      ──>  3. Command Reference
  (Architecture)             (macOS / Linux / WSL)    (CLI Cheat Sheet)
            │                         │                           │
            ▼                         ▼                           ▼
  4. Canister Guide     ──>  5. Identity Guide    ──>  6. Ledger & Cycles
  (Calls, Candid, Wasm)      (Keys, Principals)       (Conversion & Runway)
\`\`\`

---

## Core Capabilities
- Local Sandbox Execution: Initialize local consensus replicas running on 127.0.0.1:4943.
- Candid Interface Definition: Encode structured parameters (records, variants, and vectors).
- Reverse-Gas Tokenomics: Canister-funded gas model using Cycles.
- Cryptographic Access Control: Manage Ed25519/Secp256k1 key identities and multi-user roles.
- Mainnet Deployment: Deploy canisters to the public Internet Computer network.`,
  },
  {
    id: 'intro',
    title: 'Architecture & Core Concepts',
    eyebrow: 'Module 2 • Core Architecture',
    order: 1,
    slug: 'introduction',
    description: 'Understand how canisters, WebAssembly bytecode, persistent linear memory, reverse gas, and Candid serialization work under the hood.',
    content: `# Introduction to DFX & The Internet Computer

dfx (DFINITY Execution tool) is the official command-line interface for developing, compiling, deploying, and managing WebAssembly smart contracts on the Internet Computer (ICP).

---

## Core Primitives

### 1. Canisters
A canister is a computational unit consisting of:
- WebAssembly Bytecode (.wasm): Deterministic executable code.
- Persistent Linear & 64-Bit Stable Memory: State persists across execution turns and upgrades.
- Canister ID: A unique 27-character principal address.

### 2. Reverse-Gas Model
Unlike traditional blockchains requiring end-user gas fees:
- Canisters maintain their own fuel balance measured in Cycles.
- Query reads execute in sub-second time without cycles consumption.
- Update transactions consume cycles directly from the canister reserve.

### 3. Candid IDL (Interface Definition Language)
Candid is the language-agnostic interface description format used across the Internet Computer:
- Formalizes method signatures, input parameters, and return types.
- dfx validates parameters and serializes data between JSON, Candid text, and binary wire formats.`,
  },
  {
    id: 'install',
    title: 'Installation & Toolchain Setup',
    eyebrow: 'Module 3 • Environment Setup',
    order: 2,
    slug: 'installation',
    description: 'Step-by-step instructions to install, verify, configure, and upgrade dfx on macOS, Linux, and Windows WSL2.',
    content: `# Installing & Configuring DFX

## Installation Command
\`\`\`bash
sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
\`\`\`

The script detects host architecture, installs the dfxvm version manager, and configures binary paths.

---

## Verification & Shell Completion

\`\`\`bash
dfx --version
\`\`\`

\`\`\`bash
echo 'eval "$(dfx completion zsh)"' >> ~/.zshrc
source ~/.zshrc
\`\`\`

\`\`\`bash
echo 'eval "$(dfx completion bash)"' >> ~/.bashrc
source ~/.bashrc
\`\`\`

---

## Version Management with dfxvm
\`\`\`bash
dfxvm list-remote
\`\`\`

\`\`\`bash
dfxvm install 0.24.3
\`\`\`

\`\`\`bash
dfxvm default 0.24.3
\`\`\``,
  },
  {
    id: 'cheatsheet',
    title: 'CLI Command Reference (dfx --help)',
    eyebrow: 'Module 4 • Command Reference',
    order: 3,
    slug: 'dfx-help',
    description: 'The master CLI cheat sheet covering all global flags, project lifecycle, and diagnostic commands.',
    content: `# DFX Command Reference

Command syntax format:

\`\`\`bash
dfx [GLOBAL_OPTIONS] <SUBCOMMAND> [SUBCOMMAND_OPTIONS]
\`\`\`

---

## Global Options

| Option | Flag | Description |
|---|---|---|
| --network <NAME> | -n | Target network (local, ic, playground) |
| --identity <NAME> | -i | Execute command using specific identity |
| --verbose | -v | Display detailed RPC network output |
| --quiet | -q | Suppress non-essential output |

---

## Standard Workflow

\`\`\`bash
dfx start --background --clean
\`\`\`

\`\`\`bash
dfx new my_app && cd my_app
\`\`\`

\`\`\`bash
dfx build
\`\`\`

\`\`\`bash
dfx deploy
\`\`\`

\`\`\`bash
dfx canister call my_app_backend greet '("Developer")'
\`\`\``,
  },
  {
    id: 'canister-guide',
    title: 'Canister Management & Candid Syntax',
    eyebrow: 'Module 5 • Deep Dive',
    order: 4,
    slug: 'canister',
    description: 'Master Candid parameter syntax for records, variants, vectors, and options, plus snapshots, logs, and controller permissions.',
    content: `# Canister Management & Candid Parameter Syntax

When calling canister methods via dfx canister call, arguments are passed using Candid text format enclosed in parentheses.

---

## Candid Parameter Types

### 1. Primitives
\`\`\`bash
dfx canister call backend setUsername '("alice_crypto")'
\`\`\`

\`\`\`bash
dfx canister call backend setBalance '(1000 : nat)'
dfx canister call backend setDelta '(-42 : int)'
\`\`\`

\`\`\`bash
dfx canister call backend transferOwnership '(principal "2vxsx-fae")'
\`\`\`

### 2. Complex Records & Variants
\`\`\`bash
dfx canister call backend createUser '(record { username = "saturn"; tier = 1 : nat8; verified = true; })'
\`\`\`

\`\`\`bash
dfx canister call backend setStatus '(variant { Active })'
\`\`\`

\`\`\`bash
dfx canister call backend updateTags '(vec { "icp"; "defi"; "web3" })'
\`\`\`

---

## Call Execution Modes
- Query Calls (--query): Read-only operations executed on single replica nodes. Free of cycles.
- Update Calls: State-mutating operations processed via subnet consensus. Consumes cycles.`,
  },
  {
    id: 'identity-guide',
    title: 'Cryptographic Identity & Security',
    eyebrow: 'Module 6 • Deep Dive',
    order: 5,
    slug: 'identity',
    description: 'Managing cryptographic keypairs, PEM files, Principals, Account IDs, air-gapped signing, and role-based permissions.',
    content: `# Identity & Security Guide

All network interactions on the Internet Computer are cryptographically signed. dfx identity manages keypairs used for authorization and canister control.

---

## Identity Formats

| Type | Format | Scope | Example |
|---|---|---|---|
| Principal | Base32 with checksum hyphens | Canister calls, ICRC tokens, controllers | x4z3m-5iaaa-aaaam-qaxka-cai |
| Account Identifier | 64-character hexadecimal SHA-224 hash | Legacy ICP Ledger transfers | 5f98a760b263914a82c4488ad7ff6e... |

---

## Management Commands

\`\`\`bash
dfx identity whoami
\`\`\`

\`\`\`bash
dfx identity get-principal
\`\`\`

\`\`\`bash
dfx identity new deployer_key
\`\`\`

\`\`\`bash
dfx identity use deployer_key
\`\`\`

\`\`\`bash
dfx identity export deployer_key
\`\`\``,
  },
  {
    id: 'ledger-guide',
    title: 'Ledger, Cycles & Tokenomics',
    eyebrow: 'Module 7 • Deep Dive',
    order: 6,
    slug: 'ledger-cycles',
    description: 'Token economics on the Internet Computer: checking ICP and Cycles balances, minting cycles via CMC, and canister top-ups.',
    content: `# Ledger, Cycles & Tokenomics

Canisters consume Cycles to execute WebAssembly instructions, maintain persistent storage, and process incoming network requests.

---

## Token Model

\`\`\`
[ICP Liquid Tokens]
       │
       ▼ (Burned via Cycles Minting Canister - CMC)
[Cycles Units (1 Trillion Cycles = 1 XDR)]
       │
       ▼ (Provisioned to Canisters)
[Canister Execution & Persistent Memory Allocation]
\`\`\`

---

## Operational Commands

\`\`\`bash
dfx ledger balance --network ic
\`\`\`

\`\`\`bash
dfx cycles balance --network ic
\`\`\`

\`\`\`bash
dfx cycles convert --amount 1.0 --network ic
\`\`\`

\`\`\`bash
dfx cycles top-up 2000000000000 my_canister_id --network ic
\`\`\``,
  },
];
