import { MissionOnchainForm } from "@/components/onchain/mission-onchain-form"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Mission Onchain — Internet Computer (ICP) Website & Backend Migration",
  provider: {
    "@type": "Person",
    name: "Prasanga Raman Pokharel",
    url: "https://prasangapokharel.com.np",
  },
  serviceType: "Decentralized On-Chain Web Hosting & Smart Contract Development",
  areaServed: "Worldwide",
  offers: [
    {
      "@type": "Offer",
      name: "Frontend Only (ICP Asset Canister)",
      price: "50",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Frontend + Motoko Backend Canister",
      price: "80",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Motoko Backend Canister Only",
      price: "50",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Full-Stack + Rust Backend Canister",
      price: "120",
      priceCurrency: "USD",
    },
  ],
}

export default function PlatformOnchainCreatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MissionOnchainForm
        shareUrl="https://prasangapokharel.com.np/platform-onchain/create"
        showSeoHighlights
      />
    </>
  )
}
