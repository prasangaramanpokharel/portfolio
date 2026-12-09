import type { Metadata } from "next"
import Link from "next/link"
import { FileTextGlassIcon as FileText } from "@thesvg/ui-react/file-text"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { MailGlassIcon as Mail } from "@thesvg/ui-react/mail"

export const metadata: Metadata = {
  title: "Terms of Service & Code Disclaimer | Prasanga Pokharel",
  description:
    "Terms of service, technical code disclaimer, and content licensing terms for prasangapokharel.com.np.",
  alternates: {
    canonical: "https://prasangapokharel.com.np/terms",
  },
}

export default function TermsOfServicePage() {
  const lastUpdated = "October 26, 2026"

  return (
    <div className="pt-12 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top back nav */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/70 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-3 pb-8 border-b border-border/60">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
          <FileText className="size-3.5" />
          <span>Legal & Compliance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Terms of Service &amp; Technical Disclaimer
        </h1>
        <p className="text-sm text-muted-foreground">
          Last Updated: {lastUpdated} • Effective Date: October 26, 2026
        </p>
      </div>

      {/* Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none pt-8 space-y-8 text-sm sm:text-base leading-relaxed text-foreground/90">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
          <p>
            By accessing or reading content on <strong>prasangapokharel.com.np</strong> (&quot;the Site&quot;), you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please discontinue using the website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">2. Code Snippets &amp; Tutorial Licensing</h2>
          <p>
            Unless explicitly stated otherwise, all software code snippets, architectural patterns, and programming algorithms published in our technical guides and blog articles are released under the{" "}
            <strong>MIT License</strong>.
          </p>
          <p>
            You are granted permission to use, study, copy, modify, merge, publish, and distribute code snippets from our tutorials in your own private, open-source, or commercial software projects without attribution fees.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl p-6 border border-border/80 bg-muted/30">
          <h2 className="text-xl font-bold text-foreground">3. Technical &amp; &quot;As-Is&quot; Disclaimer</h2>
          <p>
            The software architectures, performance benchmarks, and tutorials presented on this website are provided strictly on an <strong>&quot;AS IS&quot; and &quot;AS AVAILABLE&quot;</strong> basis for informational and educational purposes.
          </p>
          <p>
            While every effort is made to verify accuracy, software libraries, APIs, and cloud services (such as Next.js, Go, PostgreSQL, and LLM APIs) evolve rapidly. We make no representations or warranties regarding fitness for a particular production workload. You assume full responsibility for testing code in isolated staging environments before deployment to production systems.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">4. Advertising &amp; Affiliate Disclosure</h2>
          <p>
            In compliance with FTC guidelines and advertising standards:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              This Site serves programmatic display advertisements provided by third-party advertising partners, including Adcash.
            </li>
            <li>
              Certain technical recommendations or links may be affiliate links. If you register or purchase a product through an affiliate link, we may receive a commission at no additional cost to you. We only recommend tools and services that we believe provide genuine engineering value.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">5. Inquiries &amp; Consulting Engagements</h2>
          <p>
            Submitting a project proposal through our inquiries form does not establish an immediate binding client relationship until a formal statement of work or development agreement is signed by both parties.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-border/60">
          <h2 className="text-xl font-bold text-foreground">6. Contact &amp; Questions</h2>
          <p>For questions regarding these Terms of Service, please reach out to:</p>
          <div className="flex items-center gap-2 text-primary font-medium">
            <Mail className="size-4" />
            <a href="mailto:prasangaramanpokharel@gmail.com" className="hover:underline">
              prasangaramanpokharel@gmail.com
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
