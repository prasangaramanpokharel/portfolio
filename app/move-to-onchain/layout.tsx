import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mission Onchain — Move Your Website & Backend On-Chain | Prasanga Pokharel",
  description:
    "Move your website or web app on-chain to the Internet Computer (ICP). Frontend hosting from $50, full-stack with Motoko backend from $80, or Rust canisters at $120.",
  keywords: [
    "Mission Onchain",
    "Move to Onchain",
    "Internet Computer",
    "ICP hosting",
    "Motoko developer",
    "Rust canister",
    "decentralized web hosting",
    "Prasanga Pokharel",
  ],
  openGraph: {
    type: "website",
    url: "https://prasangapokharel.com.np/move-to-onchain",
    title: "Mission Onchain — Move Your Website On-Chain from $50",
    description:
      "Affordable on-chain migration to Internet Computer (ICP). Frontend only $50, Full-Stack with Motoko $80, Motoko backend $50, Rust backend $120.",
    siteName: "Prasanga Pokharel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mission Onchain — Move Your Website On-Chain from $50",
    description:
      "Move your website or app on-chain: Frontend $50, Frontend + Motoko $80, Rust Backend $120. Zero centralized server lock-in.",
    creator: "@webdeveloperEN",
  },
}

export default function MoveToOnchainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
