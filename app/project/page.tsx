"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { SendGlassIcon as Send } from "@thesvg/ui-react/send"
import { GlobeGlassIcon as Globe } from "@thesvg/ui-react/globe"
import { CodeGlassIcon as Code } from "@thesvg/ui-react/code"
import { CpuGlassIcon as Cpu } from "@thesvg/ui-react/cpu"
import { CreditCardGlassIcon as CreditCard } from "@thesvg/ui-react/credit-card"
import { BotGlassIcon as Bot } from "@thesvg/ui-react/bot"
import { ServerGlassIcon as Server } from "@thesvg/ui-react/server"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { TextAnimate } from "@/components/ui/text-animate"
import { ShineBorder } from "@/components/ui/shine-border"
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
  StepperTrigger,
} from "@/components/reui/stepper"

const services = [
  {
    id: "icp",
    title: "Internet Computer (ICP) Canisters & dApps",
    description: "Production Motoko/Rust canisters, Internet Identity auth, ICRC-1/2 token transfers, and decentralized state architecture.",
    price: "From $1,200",
    badge: "Core Specialty",
    icon: Cpu,
  },
  {
    id: "fullstack",
    title: "Full Stack Web Application",
    description: "Production Next.js frontends with high-performance Go/Node backends, PostgreSQL/MySQL, auth, and interactive dashboards.",
    price: "From $1,200",
    icon: Code,
  },
  {
    id: "ai",
    title: "AI Workflows & RAG Systems",
    description: "Vector search, persistent memory consoles, customized prompt pipelines, and switchable LLM foundation models.",
    price: "From $800",
    icon: Bot,
  },
  {
    id: "backend",
    title: "High-Concurrency Backend & APIs",
    description: "Robust Go REST APIs, WebSocket real-time message streams, Redis caching layers, and database schema optimization.",
    price: "From $700",
    icon: Server,
  },
  {
    id: "landing",
    title: "Modern Landing Page & Web Platform",
    description: "High-converting web experience with interactive components, Core Web Vitals optimization, and technical SEO.",
    price: "From $400",
    icon: Globe,
  },
  {
    id: "payment",
    title: "Payment Gateway Integration",
    description: "Native eSewa, Khalti, Stripe, or PayPal checkout flows with automated invoicing and webhook verification.",
    price: "From $300",
    icon: CreditCard,
  },
]

export default function ProjectPage() {
  const [step, setStep] = React.useState(1)
  const [selectedService, setSelectedService] = React.useState("icp")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [telegram, setTelegram] = React.useState("")
  const [timeline, setTimeline] = React.useState("2-4 weeks")
  const [budget, setBudget] = React.useState("$1,000 - $3,000")
  const [details, setDetails] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    const chosen = services.find((s) => s.id === selectedService)?.title || selectedService

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: chosen,
          name,
          email,
          telegram,
          budget,
          timeline,
          details,
        }),
      })
    } catch (err) {
      console.error("Failed to save inquiry to database:", err)
    }

    const text = encodeURIComponent(
      `Hello Prasanga! I want to start a project.\n\n` +
      `Service: ${chosen}\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Telegram/Phone: ${telegram}\n` +
      `Budget: ${budget}\n` +
      `Timeline: ${timeline}\n\n` +
      `Project Scope:\n${details}`
    )
    window.open(`https://t.me/webdeveloperEN?text=${text}`, "_blank")
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <div className="pt-8 sm:pt-12 pb-20 max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Bar with clear navigation */}
      <div className="flex items-center justify-between pb-2 border-b border-border/40">
        <Button asChild variant="ghost" size="sm" className="hover:bg-accent/60">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </Button>

        <Badge variant="secondary" className="px-3 py-1 font-mono text-xs border border-primary/30 text-primary">
          Step {step} of 3
        </Badge>
      </div>

      {/* Header section with TextAnimate */}
      <div className="text-center space-y-3 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold text-primary">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Project Inquiry Form</span>
        </div>
        <TextAnimate
          as="h1"
          by="word"
          animation="blurInUp"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight"
        >
          Start Your Project
        </TextAnimate>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Tell me what you are building. I will evaluate technical requirements, recommend architecture, and send an estimated timeline.
        </p>
      </div>

      {submitted ? (
        <Card className="relative overflow-hidden border-primary/30 bg-card/80 backdrop-blur-xl p-8 sm:p-12 text-center space-y-6 shadow-2xl max-w-xl mx-auto">
          <ShineBorder
            borderWidth={1.5}
            duration={10}
            shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
          />
          <div className="w-16 h-16 rounded-full bg-primary/20 text-primary mx-auto flex items-center justify-center shadow-inner">
            <Check className="w-8 h-8 stroke-[2.5]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Inquiry Ready!</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Your inquiry has been opened in Telegram. You can also reach out directly via email to{" "}
              <a href="mailto:prasangaramanpokharel@gmail.com" className="text-primary underline font-medium">
                prasangaramanpokharel@gmail.com
              </a>.
            </p>
          </div>
          <Button asChild className="bg-primary text-primary-foreground shadow-lg">
            <Link href="/">Return to Portfolio</Link>
          </Button>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8 w-full">
          <Stepper
            value={step}
            onValueChange={setStep}
            className="w-full space-y-8"
            indicators={{
              completed: <Check className="size-3.5 stroke-[3]" />,
            }}
          >
            <StepperNav className="max-w-md sm:max-w-lg mx-auto">
              <StepperItem step={1}>
                <StepperTrigger className="flex items-center gap-2">
                  <StepperIndicator className="size-6 text-xs font-bold border border-border data-[state=completed]:bg-primary data-[state=completed]:text-primary-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    1
                  </StepperIndicator>
                  <span className="text-xs font-semibold text-foreground">Service</span>
                </StepperTrigger>
                <StepperSeparator className="group-data-[state=completed]/step:bg-primary" />
              </StepperItem>

              <StepperItem step={2}>
                <StepperTrigger className="flex items-center gap-2">
                  <StepperIndicator className="size-6 text-xs font-bold border border-border data-[state=completed]:bg-primary data-[state=completed]:text-primary-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    2
                  </StepperIndicator>
                  <span className="text-xs font-semibold text-foreground">Contact</span>
                </StepperTrigger>
                <StepperSeparator className="group-data-[state=completed]/step:bg-primary" />
              </StepperItem>

              <StepperItem step={3}>
                <StepperTrigger className="flex items-center gap-2">
                  <StepperIndicator className="size-6 text-xs font-bold border border-border data-[state=completed]:bg-primary data-[state=completed]:text-primary-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    3
                  </StepperIndicator>
                  <span className="text-xs font-semibold text-foreground">Scope</span>
                </StepperTrigger>
              </StepperItem>
            </StepperNav>

            <StepperPanel className="w-full">
              {/* STEP 1: Service Selection */}
              <StepperContent value={1} className="space-y-6 w-full">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-1">
                  <div>
                    <h2 className="text-xl font-bold text-foreground tracking-tight">Select a Core Service</h2>
                    <p className="text-sm text-muted-foreground">Choose the primary capability needed for your project</p>
                  </div>
                  <span className="text-xs text-muted-foreground/80 font-medium">Click to select and proceed</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {services.map((svc) => {
                    const Icon = svc.icon
                    const isSelected = selectedService === svc.id
                    return (
                      <div
                        key={svc.id}
                        onClick={() => setSelectedService(svc.id)}
                        className={`group relative cursor-pointer rounded-2xl border p-5 sm:p-6 transition-colors duration-200 flex flex-col justify-between gap-5 ${
                          isSelected
                            ? "border-primary bg-primary/10 ring-2 ring-primary/50 shadow-xl shadow-primary/10"
                            : "border-border/70 bg-card/70 hover:border-primary/40 hover:bg-card/90"
                        }`}
                      >
                        {isSelected && (
                          <ShineBorder
                            borderWidth={1}
                            duration={14}
                            shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
                          />
                        )}

                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between gap-3">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isSelected ? "bg-primary text-primary-foreground shadow-sm" : "bg-primary/10 text-primary"
                            }`}>
                              <Icon className="w-5 h-5" />
                            </div>

                            {/* Pricing Badge & Specialty Flag */}
                            <div className="flex items-center gap-2 shrink-0">
                              {"badge" in svc && svc.badge && (
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-tight bg-primary/10 text-primary border border-primary/25">
                                  {svc.badge}
                                </span>
                              )}
                              <div className={`px-3 py-1 rounded-full text-xs font-bold tracking-tight shadow-xs ${
                                isSelected
                                  ? "bg-primary text-primary-foreground ring-1 ring-white/20"
                                  : "bg-muted text-foreground border border-border/80"
                              }`}>
                                {svc.price}
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-bold text-foreground text-base sm:text-lg tracking-tight group-hover:text-primary transition-colors">
                              {svc.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1.5">
                              {svc.description}
                            </p>
                          </div>
                        </div>

                        {/* Selection Status Row */}
                        <div className="flex items-center justify-between pt-3 border-t border-border/40">
                          <span className={`text-xs font-semibold ${isSelected ? "text-primary" : "text-muted-foreground"}`}>
                            {isSelected ? "Selected Service" : "Click to select"}
                          </span>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                            isSelected ? "bg-primary text-primary-foreground shadow-xs" : "border-2 border-muted-foreground/30"
                          }`}>
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="flex justify-end pt-4">
                  <Button type="button" onClick={() => setStep(2)} className="bg-primary text-primary-foreground shadow-lg px-8 py-2.5 font-semibold text-sm">
                    Next: Contact Details
                  </Button>
                </div>
              </StepperContent>

              {/* STEP 2: Client Info */}
              <StepperContent value={2} className="space-y-6 rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
                <div>
                  <h2 className="text-lg font-bold text-foreground">Your Contact Information</h2>
                  <p className="text-xs text-muted-foreground">How should I reach you with the proposal?</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-foreground">Your Name / Company *</label>
                      <Input
                        required
                        placeholder="e.g. Alex Henderson / Acme Labs"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-background/80"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-foreground">Email Address *</label>
                      <Input
                        required
                        type="email"
                        placeholder="alex@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-background/80"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-foreground">Telegram Handle or WhatsApp (Recommended)</label>
                    <Input
                      placeholder="@alex_dev or +1 234 567 890"
                      value={telegram}
                      onChange={(e) => setTelegram(e.target.value)}
                      className="bg-background/80"
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button
                    type="button"
                    disabled={!name || !email}
                    onClick={() => setStep(3)}
                    className="bg-primary text-primary-foreground shadow-lg px-6 font-semibold"
                  >
                    Next: Project Scope
                  </Button>
                </div>
              </StepperContent>

              {/* STEP 3: Project Scope & Budget */}
              <StepperContent value={3} className="space-y-6 rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
                <div>
                  <h2 className="text-lg font-bold text-foreground">Project Scope & Timeline</h2>
                  <p className="text-xs text-muted-foreground">Give me a sense of what needs to be built and your expected schedule</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-foreground">Target Budget Range</Label>
                    <Select value={budget} onValueChange={(val) => { if (val) setBudget(val) }}>
                      <SelectTrigger className="w-full h-10 bg-background/90 text-sm shadow-xs font-medium">
                        <SelectValue placeholder="Target Budget Range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Under $500">Under $500</SelectItem>
                        <SelectItem value="$500 - $1,500">$500 - $1,500</SelectItem>
                        <SelectItem value="$1,500 - $3,500">$1,500 - $3,500</SelectItem>
                        <SelectItem value="$3,500 - $10,000+">$3,500 - $10,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-foreground">Target Completion Timeline</Label>
                    <Select value={timeline} onValueChange={(val) => { if (val) setTimeline(val) }}>
                      <SelectTrigger className="w-full h-10 bg-background/90 text-sm shadow-xs font-medium">
                        <SelectValue placeholder="Target Completion Timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ASAP (within 1-2 weeks)">ASAP (within 1-2 weeks)</SelectItem>
                        <SelectItem value="2-4 weeks">2-4 weeks</SelectItem>
                        <SelectItem value="1-2 months">1-2 months</SelectItem>
                        <SelectItem value="Flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-foreground">Project Scope & Requirements *</label>
                  <Textarea
                    required
                    rows={4}
                    placeholder="Describe key features, target users, preferred tech stack, and any existing design/code."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="bg-background/80"
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={!details || isSubmitting}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 px-7 font-semibold"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {isSubmitting ? "Submitting..." : "Submit Inquiry to Telegram"}
                  </Button>
                </div>
              </StepperContent>
            </StepperPanel>
          </Stepper>
        </form>
      )}
    </div>
  )
}
