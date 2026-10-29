import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DFX Canister SDK Interactive Lab & Guide | Prasanga Pokharel",
  description:
    "Master the DFINITY Internet Computer DFX Canister SDK with an interactive browser terminal simulator, step-by-step developer challenges, and reference documentation.",
  keywords: [
    "DFINITY",
    "Internet Computer",
    "ICP",
    "DFX SDK",
    "dfx commands",
    "Canisters",
    "Motoko",
    "Rust",
    "Interactive Terminal",
    "Prasanga Pokharel",
  ],
  openGraph: {
    title: "DFX Canister SDK Interactive Lab & Guide",
    description:
      "Interactive command-line simulator and mastery challenges for DFINITY Internet Computer developers.",
    type: "website",
  },
};

export default function DfxLearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
