import type { Metadata } from "next"
import Link from "next/link"
import { ShieldGlassIcon as Shield } from "@thesvg/ui-react/shield"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { MailGlassIcon as Mail } from "@thesvg/ui-react/mail"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"

export const metadata: Metadata = {
  title: "Privacy Policy | Prasanga Pokharel",
  description:
    "Privacy Policy for Prasanga Pokharel's personal portfolio and engineering publication, outlining data practices, cookies, and advertising compliance.",
  alternates: {
    canonical: "https://prasangapokharel.com.np/privacy",
  },
}

export default function PrivacyPolicyPage() {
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
          <Shield className="size-3.5" />
          <span>Legal & Compliance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Last Updated: {lastUpdated} • Effective Date: October 26, 2026
        </p>
      </div>

      {/* Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none pt-8 space-y-8 text-sm sm:text-base leading-relaxed text-foreground/90">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">1. Introduction</h2>
          <p>
            Welcome to the personal portfolio and technical publication of <strong>Prasanga Raman Pokharel</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), hosted at{" "}
            <Link href="https://prasangapokharel.com.np" className="text-primary hover:underline">
              https://prasangapokharel.com.np
            </Link>{" "}
            (the &quot;Site&quot;). We respect your privacy and are committed to protecting personal data collected through your interactions with our portfolio, articles, and inquiry forms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">2. Information We Collect</h2>
          <p>We collect information in the following ways:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Direct Interactions:</strong> When you submit a project inquiry via our contact form or leave a comment on a technical article, we collect your name, email address, optional contact handle (such as Telegram), and project or message details.
            </li>
            <li>
              <strong>Server Logs and Anonymous Analytics:</strong> When you access the Site, our hosting servers (Vercel) and database infrastructure (ICPDB on Internet Computer) log standard web traffic information including IP address, user-agent string, page referral URLs, and visit timestamps. This data is aggregated and anonymized for security and performance diagnostics.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">3. Cookies and Tracking Technologies</h2>
          <p>
            The Site uses standard cookies, local storage, and similar technologies to enhance user experience. These include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Functional &amp; Preference Storage:</strong> Used to remember your interface preferences (such as Dark/Light theme mode) and articles you have liked in your browser.
            </li>
            <li>
              <strong>Analytics &amp; Performance Cookies:</strong> Used to measure article read counts and ensure fair traffic reporting.
            </li>
          </ul>
        </section>

        <section className="space-y-3 rounded-2xl p-6 border border-primary/20 bg-primary/5">
          <h2 className="text-xl font-bold text-foreground">4. Third-Party Advertising &amp; Monetization Partners</h2>
          <p>
            To support ongoing research, server maintenance, and the creation of free technical tutorials, this Site works with third-party advertising networks, including <strong>Adcash</strong>.
          </p>
          <p>
            These advertising partners may serve programmatic ad tags, banners, and scripts (such as <code>aclib.js</code>) on our pages. These third parties may automatically collect certain device and network data (such as non-identifying browser cookies, IP addresses, advertising identifiers, and interaction data) to deliver contextual and interest-based advertisements.
          </p>
          <p className="text-xs text-muted-foreground">
            You can learn more about how Adcash manages data and privacy by reviewing the{" "}
            <a
              href="https://adcash.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline inline-flex items-center gap-1"
            >
              Adcash Privacy Policy <ExternalLink className="size-3" />
            </a>
            . You may also opt out of personalized interest-based advertising via the Digital Advertising Alliance at{" "}
            <a
              href="https://optout.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              aboutads.info
            </a>{" "}
            or the European Interactive Digital Advertising Alliance at{" "}
            <a
              href="https://www.youronlinechoices.eu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              youronlinechoices.eu
            </a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">5. How We Use Your Information</h2>
          <p>We strictly use collected information to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Respond to engineering consulting and freelance inquiries submitted by you.</li>
            <li>Display approved community comments on blog tutorials.</li>
            <li>Protect our platform against spam, brute-force attacks, and abusive crawlers.</li>
            <li>Evaluate reader interest across software engineering topics.</li>
          </ul>
          <p>We do not sell, rent, or trade your personal contact details to any third-party marketing firms.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">6. Your Data Protection Rights (GDPR &amp; CCPA)</h2>
          <p>
            Under global privacy frameworks including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you retain the right to:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Request access to any personal data we hold about you.</li>
            <li>Request the deletion or anonymization of your comments or contact submissions.</li>
            <li>Object to or restrict the processing of your data.</li>
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-border/60">
          <h2 className="text-xl font-bold text-foreground">7. Contact Information</h2>
          <p>
            If you have any questions regarding this Privacy Policy or wish to exercise your data rights, please contact:
          </p>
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
