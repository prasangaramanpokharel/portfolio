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
    hint: 'Use dfx start with --background and --clean to start fresh without blocking your terminal.',
    simulatedOutput: `Running dfx start:
Using the default configuration for the local network.
Replica version: 0.18.0
Starting webserver on 127.0.0.1:4943...
Binding to 127.0.0.1:4943...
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
    description: 'Create a new Internet Computer starter project pre-configured with dfx.json and Motoko or Rust templates.',
    expectedCommandPattern: /^dfx\s+new\s+([a-zA-Z0-9_-]+)/,
    sampleCommand: 'dfx new hello_world',
    hint: 'Type dfx new followed by a project name like "hello_world" or "my_app".',
    simulatedOutput: `Creating new project "hello_world"...
CREATE hello_world/dfx.json
CREATE hello_world/package.json
CREATE hello_world/README.md
CREATE hello_world/src/hello_world_backend/main.mo
CREATE hello_world/src/hello_world_frontend/src/index.html
Project scaffolded successfully!
Run "cd hello_world && dfx deploy" to launch your canisters.`,
    xp: 75,
    explanation: 'dfx new creates a standard directory structure configured with dfx.json, defining backend and frontend canisters.',
  },
  {
    id: 'get-principal',
    order: 3,
    title: 'Inspect Cryptographic Principal ID',
    category: 'Identity',
    description: 'Query your active cryptographic identity to retrieve your 27-character public Principal ID address.',
    expectedCommandPattern: /^dfx\s+identity\s+get-principal$/,
    sampleCommand: 'dfx identity get-principal',
    hint: 'Run dfx identity get-principal to display your active address.',
    simulatedOutput: `x4z3m-5iaaa-aaaam-qaxka-cai`,
    xp: 60,
    explanation: 'A principal is the public Base32 cryptographic representation of your identity, used for access control and canister ownership.',
  },
  {
    id: 'build-wasm',
    order: 4,
    title: 'Compile Canister to WebAssembly',
    category: 'Lifecycle',
    description: 'Compile your smart contract logic into deterministic WebAssembly bytecode and generate Candid interface definitions.',
    expectedCommandPattern: /^dfx\s+build(\s+--all)?(\s+[a-zA-Z0-9_-]+)?$/,
    sampleCommand: 'dfx build',
    hint: 'Type dfx build to compile all canisters defined in dfx.json.',
    simulatedOutput: `Building canisters...
Compiling canister "hello_world_backend"...
Generating Candid interface declaration at src/declarations/hello_world_backend/hello_world_backend.did...
Optimizing WebAssembly module...
Wasm size: 184.2 KiB
Building frontend assets...
Build complete! Output located at .dfx/local/canisters/`,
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
    hint: 'Run dfx deploy to build and install your canisters locally.',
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
    hint: 'Use dfx canister call <canister> <method> \'(<args>)\' --query.',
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
    hint: 'Run dfx canister status followed by your canister name.',
    simulatedOutput: `Canister status: Running
Controllers: x4z3m-5iaaa-aaaam-qaxka-cai
Memory allocation: 0
Compute allocation: 0
Freezing threshold: 2_592_000
Memory size: 2_458_102 Bytes (~2.34 MiB)
Balance: 3_142_901_234_567 Cycles (~3.14 TC)
Module hash: 0x9b46df51f98b9...e27b68`,
    xp: 90,
    explanation: 'dfx canister status queries the management canister to report controller rights, memory size, and burn runway.',
  },
  {
    id: 'cycles-balance',
    order: 8,
    title: 'Check Cycles Ledger Balance',
    category: 'Economics',
    description: 'Check the balance of your active identity on the official Cycles Ledger (um5iw-rqaaa-aaaaq-qaaba-cai).',
    expectedCommandPattern: /^dfx\s+cycles(\s+--network\s+[a-zA-Z0-9_-]+)?\s+balance/,
    sampleCommand: 'dfx cycles balance --network ic',
    hint: 'Run dfx cycles balance --network ic to check your mainnet cycle reserves.',
    simulatedOutput: `18.450 TC (trillion cycles)`,
    xp: 85,
    explanation: 'The Cycles Ledger allows principals to hold cycles natively without deploying an individual third-party wallet canister.',
  },
  {
    id: 'cycles-convert',
    order: 9,
    title: 'Mint Cycles via Cycles Minting Canister',
    category: 'Economics',
    description: 'Convert liquid ICP tokens into compute cycles using the Cycles Minting Canister (CMC) at current SDR market exchange rates.',
    expectedCommandPattern: /^dfx\s+cycles(\s+--network\s+[a-zA-Z0-9_-]+)?\s+convert\s+--amount\s+([0-9.]+)/,
    sampleCommand: 'dfx cycles convert --amount 1.0 --network ic',
    hint: 'Type dfx cycles convert --amount 1.0 to burn 1 ICP into cycles.',
    simulatedOutput: `Converting 1.00000000 ICP to cycles on network "ic"...
Current XDR exchange rate: 1 ICP = 3.42 XDR (~3.42 Trillion Cycles)
Transaction block index: 14,892,103
Success! Minted 3,420,000,000,000 Cycles into principal x4z3m-5iaaa-aaaam-qaxka-cai.
New cycles balance: 21.870 TC.`,
    xp: 120,
    explanation: 'dfx cycles convert burns ICP at the protocol level via the CMC, issuing cycles pegged to the IMF SDR basket.',
  },
  {
    id: 'stop-replica',
    order: 10,
    title: 'Gracefully Shut Down Local Replica',
    category: 'Lifecycle',
    description: 'Gracefully terminate the background Internet Computer replica and flush state caches to disk.',
    expectedCommandPattern: /^dfx\s+(stop|killall)$/,
    sampleCommand: 'dfx stop',
    hint: 'Run dfx stop or dfx killall to stop the local network replica.',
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

Welcome to the **DFX Interactive Learning Environment**. This platform provides practical, terminal-grade simulations and exhaustive documentation to help you master smart contract development on the **Internet Computer (ICP)**.

---

## The Learning Path

\`\`\`
  1. Introduction       ──>  2. Installation      ──>  3. Command Reference
  (Architecture & Concepts)  (macOS / Linux / WSL)    (dfx --help Cheat Sheet)
            │                         │                           │
            ▼                         ▼                           ▼
  4. Canister Guide     ──>  5. Identity Guide    ──>  6. Ledger & Cycles
  (Calls, Candid, Wasm)      (Keys, Principals)       (Conversion & Runway)
\`\`\`

---

## Key Capabilities You Will Master
- **Local Sandbox Execution**: Boot zero-dependency local consensus replicas running on \`127.0.0.1:4943\`.
- **Candid Interface Definition**: Encode complex parameters (records, variants, optional types, and arrays).
- **Reverse-Gas Tokenomics**: Eliminate end-user transaction fees by funding canisters with Cycles.
- **Cryptographic Access Control**: Manage Ed25519/Secp256k1 key identities and multi-user testing roles.
- **Production CI/CD Automation**: Deploy canisters to Mainnet using headless environment variables and automated top-ups.`,
  },
  {
    id: 'intro',
    title: 'Architecture & Core Concepts',
    eyebrow: 'Module 2 • Core Architecture',
    order: 1,
    slug: 'introduction',
    description: 'Understand how canisters, WebAssembly bytecode, persistent linear memory, reverse gas, and Candid serialization work under the hood.',
    content: `# Introduction to DFX & The Internet Computer

**\`dfx\`** (DFINITY Execution tool) is the official command-line interface for developing, compiling, deploying, and managing WebAssembly smart contracts on the **Internet Computer (ICP)**.

---

## Core Internet Computer Primitives

### 1. Canisters
A canister is a computational container consisting of:
- **WebAssembly Bytecode (\`.wasm\`)**: Compiled logic executed deterministically.
- **Persistent Linear & 64-Bit Stable Memory**: State is preserved across execution turns and upgrades without an external database.
- **Canister ID**: A unique 27-character principal (e.g. \`bkyz2-fmaaa-aaaaa-qaaaq-cai\`).

### 2. The Reverse-Gas Model
Unlike traditional blockchains (e.g., Ethereum or Solana) where users must pay network gas fees for every interaction:
- Canisters hold their own fuel balance measured in **Cycles** (1 Trillion Cycles $\\approx$ 1 XDR $\\approx$ $1.30 USD).
- Query reads are **free and sub-second**.
- Update transactions consume cycles directly from the canister's reserve, allowing Web2-style onboarding without wallet friction.

### 3. Candid IDL (Interface Definition Language)
Candid is the language-agnostic interface description language used on the Internet Computer:
- It defines canister method signatures, input parameters, and return types.
- \`dfx\` parses \`.did\` files to automatically validate commands and serialize JSON or Candid text into binary over HTTP boundary nodes.`,
  },
  {
    id: 'install',
    title: 'Installation & Toolchain Setup',
    eyebrow: 'Module 3 • Environment Setup',
    order: 2,
    slug: 'installation',
    description: 'Step-by-step instructions to install, verify, configure, and upgrade dfx on macOS, Linux, and Windows WSL2.',
    content: `# Installing & Configuring DFX

## Quick Installation Script
Run the official installer in your terminal:
\`\`\`bash
sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
\`\`\`

The script automatically detects your architecture (Apple Silicon, Intel x86_64, or Linux ARM/x64), installs \`dfxvm\` (version manager), and places binaries into \`~/.local/share/dfx/bin\`.

---

## Verifying & Shell Completion

\`\`\`bash
# Check installed version
dfx --version

# Add autocompletions for Zsh
echo 'eval "$(dfx completion zsh)"' >> ~/.zshrc
source ~/.zshrc

# Add autocompletions for Bash
echo 'eval "$(dfx completion bash)"' >> ~/.bashrc
source ~/.bashrc
\`\`\`

---

## Managing Multiple Versions with \`dfxvm\`
\`\`\`bash
# List available releases
dfxvm list-remote

# Install a specific version
dfxvm install 0.24.3

# Set default SDK version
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
    content: `# DFX Command Reference (\`dfx --help\`)

The \`dfx\` command line provides a structured command hierarchy:

\`\`\`bash
dfx [GLOBAL_OPTIONS] <SUBCOMMAND> [SUBCOMMAND_OPTIONS]
\`\`\`

---

## Global Options

| Option | Flag | Description |
|---|---|---|
| \`--network <NAME>\` | \`-n\` | Target network: \`local\`, \`ic\`, \`playground\`, or custom URL |
| \`--identity <NAME>\` | \`-i\` | Execute command as a specific identity without switching globally |
| \`--verbose\` | \`-v\` | Display raw HTTP outcalls and RPC debugging output |
| \`--quiet\` | \`-q\` | Suppress informational logs |

---

## Common Project Workflow
\`\`\`bash
# 1. Start local replica
dfx start --background --clean

# 2. Create and enter new project
dfx new my_app && cd my_app

# 3. Build WebAssembly code
dfx build

# 4. Deploy all canisters
dfx deploy

# 5. Call a public method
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

When calling canister methods via \`dfx canister call\`, arguments must be provided in **Candid Text format** wrapped in parentheses \`'()'\`.

---

## Candid Parameter Types

### 1. Primitive Types
\`\`\`bash
# Text (Strings)
dfx canister call backend setUsername '("alice_crypto")'

# Natural Numbers (nat) and Signed Integers (int)
dfx canister call backend setBalance '(1000 : nat)'
dfx canister call backend setDelta '(-42 : int)'

# Principals
dfx canister call backend transferOwnership '(principal "2vxsx-fae")'
\`\`\`

### 2. Complex Records & Variants
\`\`\`bash
# Records (Key-Value Structs)
dfx canister call backend createUser '(record {
  username = "saturn";
  tier = 1 : nat8;
  verified = true;
})'

# Variants (Enums / Tagged Unions)
dfx canister call backend setStatus '(variant { Active })'

# Vectors (Arrays)
dfx canister call backend updateTags '(vec { "icp"; "defi"; "web3" })'
\`\`\`

---

## Query vs. Update Calls
- **Query Calls (\`--query\`)**: Read-only operations. Executed on a single replica node without consensus. **Latency: ~100ms. Free of cycles.**
- **Update Calls**: State-mutating operations. Replicated across all subnet nodes via 2-second consensus rounds. **Consumes cycles.**`,
  },
  {
    id: 'identity-guide',
    title: 'Cryptographic Identity & Security',
    eyebrow: 'Module 6 • Deep Dive',
    order: 5,
    slug: 'identity',
    description: 'Managing cryptographic keypairs, PEM files, Principals, Account IDs, air-gapped signing, and role-based permissions.',
    content: `# Identity & Security Guide

On the Internet Computer, all interactions are signed cryptographically. **\`dfx identity\`** manages the keypairs used to authenticate requests, sign ledger transfers, and control canisters.

---

## Principals vs. Account Identifiers

| Identifier Type | Format | Where It Is Used | Example |
|---|---|---|---|
| **Principal** | Base32 text with checksum hyphens | Canister calls, ICRC-1/2 tokens, controllers | \`x4z3m-5iaaa-aaaam-qaxka-cai\` |
| **Account Identifier** | 64-character hexadecimal SHA-224 hash | Legacy ICP Ledger transactions | \`5f98a760b263914a82c4488ad7ff6e...\` |

---

## Identity Management Commands
\`\`\`bash
# View active identity name
dfx identity whoami

# Print active Principal ID
dfx identity get-principal

# Create new encrypted identity
dfx identity new deployer_key

# Switch active identity
dfx identity use deployer_key

# Export seed phrase for backup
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

Every canister consumes **Cycles** to execute bytecode instructions, store bytes in memory, and process network packets.

---

## Token Comparison: ICP vs. Cycles

\`\`\`
[ICP Tokens (Free Floating Exchange Price)]
             │
             ▼ (Burned via Cycles Minting Canister - CMC)
[Cycles (Pegged: 1 Trillion Cycles = 1 XDR = $1.30 USD)]
             │
             ▼ (Injected into Canisters)
[Canister Execution & 64-bit Stable Memory Runway]
\`\`\`

---

## Key Balance & Funding Commands
\`\`\`bash
# Check liquid ICP on Mainnet
dfx ledger balance --network ic

# Check Cycles Ledger balance
dfx cycles balance --network ic

# Convert 1.0 ICP into Cycles
dfx cycles convert --amount 1.0 --network ic

# Top up a canister with 2 Trillion Cycles
dfx cycles top-up 2000000000000 my_canister_id --network ic
\`\`\``,
  },
];
