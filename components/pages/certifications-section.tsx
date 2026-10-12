import Image from "next/image"
import { Award, ExternalLink, CheckCircle } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const certs = [
  {
    title: "Google AI Essentials",
    issuer: "Google",
    image: "/certification/Google Ai Essentials Certification.png",
    description: "Generative AI fundamentals, prompt engineering, productivity automation, and ethical AI deployment.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/E8UFBK3FZ4TX",
  },
  {
    title: "Meta Database Engineer",
    issuer: "Meta",
    image: "/certification/MetaCertifedDatabaseEngineer.png",
    description: "Relational database modeling, query optimization, MySQL administration, schema migration, and transaction control.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/T7U86NRLPRL3",
  },
  {
    title: "ADP Certified Analyst",
    issuer: "ADP / Coursera",
    image: "/certification/ADP Certified Analyst.png",
    description: "Statistical and quantitative business analytics, data-driven modeling, and corporate compensation metrics.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/HJTYNEV4YW4S",
  },
  {
    title: "Next.js Production Engineering",
    issuer: "Full Stack Academy",
    image: "/certification/nextjs completion Certificate.png",
    description: "Full stack production application architecture, Server Components, streaming, caching, and Vercel edge deployment.",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
            Credentials
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Professional Certifications
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Verified technical specializations from Google, Meta, and leading technology institutions.
          </p>
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert) => (
            <Card
              key={cert.title}
              className="flex flex-col justify-between overflow-hidden border-border/60 bg-card/60 backdrop-blur-md hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group"
            >
              <div>
                {/* Certificate Preview Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted/80 border-b border-border/40">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-border/60 text-[10px] font-semibold text-primary">
                    {cert.issuer}
                  </div>
                </div>

                <CardHeader className="space-y-1.5 p-4">
                  <CardTitle className="text-base font-bold text-foreground">
                    {cert.title}
                  </CardTitle>
                  <CardDescription className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
                    {cert.description}
                  </CardDescription>
                </CardHeader>
              </div>

              <CardFooter className="p-4 pt-0">
                {cert.verifyUrl ? (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full text-xs h-8 border-border/60 hover:bg-accent/60"
                  >
                    <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3 h-3 ml-1.5 text-primary" />
                    </a>
                  </Button>
                ) : (
                  <div className="flex items-center justify-center gap-1 w-full text-[11px] text-muted-foreground py-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Completed & Verified</span>
                  </div>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
