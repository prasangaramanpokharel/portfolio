import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import "@/styles/devicon.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BottomBlur } from "@/components/ui/edge-blur"
import { cn } from "@/lib/utils"
import { Analytics } from "@vercel/analytics/next"


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Prasanga Pokharel | Full Stack Developer (Go, Next.js, AI, Blockchain)",
  description:
    "Prasanga Raman Pokharel - Full Stack Software Developer building scalable backends, real-time apps, AI workflows, and Web3 infrastructure with Go, Next.js, FastAPI, and Internet Computer.",
  metadataBase: new URL("https://prasangapokharel.com.np"),
  keywords: [
    "Prasanga Pokharel",
    "Full Stack Developer",
    "Go Developer",
    "Next.js Developer",
    "AI Engineer",
    "Blockchain Developer",
    "Motoko Developer",
    "Nepal Developer",
  ],
  authors: [{ name: "Prasanga Pokharel" }],
  creator: "Prasanga Pokharel",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.prasangapokharel.com.np",
    title: "Prasanga Pokharel | Full Stack Developer",
    description:
      "Full stack software developer building high-concurrency Go services, Next.js applications, AI integrations, and Web3 smart contracts.",
    siteName: "Prasanga Pokharel",
    images: [
      {
        url: "/pp.webp",
        width: 800,
        height: 800,
        alt: "Prasanga Pokharel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasanga Pokharel | Full Stack Developer",
    description: "Go, Next.js, AI integrations, and Web3 development. Available for projects.",
    images: ["/pp.webp"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Prasanga Raman Pokharel",
    jobTitle: "Full Stack Software Developer",
    url: "https://www.prasangapokharel.com.np/",
    image: "https://www.prasangapokharel.com.np/pp.webp",
    address: {
      "@type": "PostalAddress",
      addressCountry: "NP",
    },
    knowsAbout: [
      "Go",
      "Next.js",
      "TypeScript",
      "Python",
      "Rust",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "WebSocket",
      "Server-Sent Events",
      "RAG",
      "LLM Orchestration",
      "Internet Computer",
      "Motoko",
      "Smart Contracts",
    ],
    sameAs: [
      "https://gitlab.com/prasangapokharel",
      "https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/",
    ],
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn("antialiased", fontMono.variable, inter.variable, "font-sans scroll-smooth")}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Adcash Publisher Integration - Safely guarded against race conditions and adblockers */}
        <Script
          id="aclib"
          strategy="lazyOnload"
          src="//acscdn.com/script/aclib.js"
        />
        <Script id="aclib-init" strategy="lazyOnload">
          {`
            (function initAclib(retries) {
              try {
                if (typeof window !== "undefined" && window.aclib && typeof window.aclib.runAutoTag === "function") {
                  window.aclib.runAutoTag({ zoneId: 'a6t7t600fk' });
                } else if (retries > 0) {
                  setTimeout(function() { initAclib(retries - 1); }, 250);
                }
              } catch (e) {
                // Silently ignore if blocked by client adblocker
              }
            })(12);
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BottomBlur height={80} />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
