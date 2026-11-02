import { buildFormalEditorialPrompt } from '../lib/image-prompt-engine.ts';

console.log("=== 1. BRAND: BINANCE ===");
console.log(buildFormalEditorialPrompt({
  title: "Biggest Hack in the World: Binance Suffers Unprecedented $6.3 Billion Multi-Chain Cyberattack",
  category: "Security"
}));

console.log("\n=== 2. BRAND: NEXT.JS ===");
console.log(buildFormalEditorialPrompt({
  title: "Next.js 16 App Router Performance: Server Actions, Streaming & Turbopack Masterclass",
  category: "Web Performance"
}));

console.log("\n=== 3. BRAND: PYTHON ===");
console.log(buildFormalEditorialPrompt({
  title: "Python 3.14 Free-Threading GIL Removal: Performance Benchmarks",
  category: "Backend Development"
}));

console.log("\n=== 4. BRAND: SOLANA ===");
console.log(buildFormalEditorialPrompt({
  title: "Solana Firedancer Validator Client Hits 1M TPS in Testnet",
  category: "Distributed Systems"
}));

console.log("\n=== 5. NON-BRAND: AI TRANSFORMER REASONING ===");
console.log(buildFormalEditorialPrompt({
  title: "Scaling Test-Time Compute in Large Language Models with Tree Search",
  category: "Artificial Intelligence",
  keywords: "LLM, transformer, neural, attention"
}));

console.log("\n=== 6. NON-BRAND: DATABASE DISTRIBUTED SQL ===");
console.log(buildFormalEditorialPrompt({
  title: "High-Throughput Write-Ahead Logging in Distributed Raft Clusters",
  category: "Database Engineering",
  keywords: "database, storage, wal, acid"
}));
