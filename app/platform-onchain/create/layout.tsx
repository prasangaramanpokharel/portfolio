import type { Metadata } from "next"

export const metadata: Metadata = {
  title:
    "Platform Onchain Create — Internet Computer (ICP) Web Hosting & Motoko/Rust Migration | Prasanga Pokharel",
  description:
    "Move your website on-chain to Internet Computer (ICP) asset canisters. Host Next.js on ICP from $50, full-stack Motoko canisters from $80, or high-performance Rust backends at $120 with zero centralized cloud bills.",
  keywords: [
    "Internet Computer web hosting",
    "on-chain web hosting",
    "move website on-chain",
    "host Next.js on ICP",
    "ICP asset canister",
    "Motoko vs Rust canister development",
    "decentralized cloud hosting ICP",
    "ICP reverse gas model",
    "Mission Onchain",
    "Prasanga Pokharel",
  ],
  alternates: {
    canonical: "https://prasangapokharel.com.np/platform-onchain/create",
  },
  openGraph: {
    type: "website",
    url: "https://prasangapokharel.com.np/platform-onchain/create",
    title: "Mission Onchain — Move Your Website & Backend On-Chain from $50",
    description:
      "Deploy Next.js frontends to ICP asset canisters ($50), full-stack Motoko backends ($80), or Rust canisters ($120). Tamper-proof, reverse-gas on-chain hosting.",
    siteName: "Prasanga Pokharel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mission Onchain — Host Your Website & Backend On-Chain from $50",
    description:
      "Internet Computer (ICP) on-chain migration: Frontend $50, Motoko Full-Stack $80, Rust Backend $120.",
    creator: "@webdeveloperEN",
  },
}

export default function PlatformOnchainCreateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
