"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Check, Sparkles, Send, Globe, Code, Cpu, CreditCard, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    id: "landing",
    title: "Landing Page & Portfolio",
    description: "Fast, responsive web presence with sleek design, SEO, and contact flows",
    price: "From $399",
    icon: Globe,
  },
  {
    id: "fullstack",
    title: "Full Stack Web App",
    description: "Production app with Go or Next.js backend, relational DB, auth, and dashboard",
    price: "From $1,299",
    icon: Code,
  },
  {
    id: "ai",
    title: "AI & RAG Integration",
    description: "Vector search, knowledge base retrieval, and custom LLM agent pipelines",
    price: "From $899",
    icon: Bot,
  },
  {
    id: "web3",
    title: "Web3 & ICP Canisters",
    description: "Internet Computer dApp, smart contracts, token transfers, or Internet Identity",
    price: "From $999",
    icon: Cpu,
  },
  {
    id: "payment",
    title: "Payment Gateway Integration",
    description: "Seamless eSewa, Khalti, Stripe, or PayPal checkout with webhooks & receipts",
    price: "From $349",
    icon: CreditCard,
  },
]

export default function ProjectPage() {
  const [step, setStep] = React.useState(1)
  const [selectedService, setSelectedService] = React.useState("fullstack")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [telegram, setTelegram] = React.useState("")
  const [timeline, setTimeline] = React.useState("2-4 weeks")
  const [budget, setBudget] = React.useState("$1,000 - $3,000")
  const [details, setDetails] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Open Telegram or mailto with populated inquiry details
    const chosen = services.find((s) => s.id === selectedService)?.title || selectedService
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
    setSubmitted(true)
  }

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Button asChild variant="ghost" size="sm">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </Button>

        <Badge variant="outline" className="text-primary border-primary/30">
          Step {step} of 3
        </Badge>
      </div>

      <div className="text-center space-y-3 max-w-xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Start Your Project
        </h1>
        <p className="text-sm text-muted-foreground">
          Tell me what you are building. I will evaluate technical requirements, recommend architecture, and send an estimated timeline.
        </p>
      </div>

      {submitted ? (
        <Card className="border-primary/30 bg-card p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-primary/20 text-primary mx-auto flex items-center justify-center">
            <Check className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Inquiry Prepared!</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Your inquiry has been launched in Telegram. You can also send this summary directly via email to{" "}
              <a href="mailto:prasangaramanpokharel@gmail.com" className="text-primary underline">
                prasangaramanpokharel@gmail.com
              </a>.
            </p>
          </div>
          <Button asChild className="bg-primary text-primary-foreground">
            <Link href="/">Return to Portfolio</Link>
          </Button>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Stepper Navigation */}
          <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                step === 1 ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60 text-muted-foreground"
              }`}
            >
              1. Service
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                step === 2 ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60 text-muted-foreground"
              }`}
            >
              2. Contact
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                step === 3 ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border/60 text-muted-foreground"
              }`}
            >
              3. Scope
            </button>
          </div>

          {/* STEP 1: Service Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-foreground">Select a Core Service</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((svc) => {
                  const Icon = svc.icon
                  const isSelected = selectedService === svc.id
                  return (
                    <div
                      key={svc.id}
                      onClick={() => setSelectedService(svc.id)}
                      className={`cursor-pointer rounded-2xl border p-5 transition-all duration-200 flex flex-col justify-between space-y-4 ${
                        isSelected
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-md"
                          : "border-border/60 bg-card/60 hover:border-primary/40"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Icon className="w-5 h-5" />
                          </div>
                          <Badge variant="secondary" className="text-xs font-semibold text-primary">
                            {svc.price}
                          </Badge>
                        </div>
                        <h3 className="font-bold text-foreground text-sm">{svc.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{svc.description}</p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-medium text-primary pt-1">
                        {isSelected ? <Check className="w-4 h-4" /> : <span className="w-4 h-4 rounded-full border border-border" />}
                        <span>{isSelected ? "Selected" : "Select"}</span>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="flex justify-end pt-4">
                <Button type="button" onClick={() => setStep(2)} className="bg-primary text-primary-foreground">
                  Next: Contact Details
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Client Info */}
          {step === 2 && (
            <div className="space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-8">
              <h2 className="text-lg font-bold text-foreground">Your Contact Information</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Your Name / Company *</label>
                  <Input
                    required
                    placeholder="e.g. Alex Henderson / Acme Labs"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Email Address *</label>
                  <Input
                    required
                    type="email"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Telegram Handle or Phone (Optional)</label>
                  <Input
                    placeholder="@alex_dev or +1 234 567 890"
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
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
                  className="bg-primary text-primary-foreground"
                >
                  Next: Project Scope
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Project Scope & Budget */}
          {step === 3 && (
            <div className="space-y-6 rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-8">
              <h2 className="text-lg font-bold text-foreground">Project Scope & Budget</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Target Budget</label>
                  <select
                    className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="Under $500" className="bg-card">Under $500</option>
                    <option value="$500 - $1,500" className="bg-card">$500 - $1,500</option>
                    <option value="$1,500 - $3,500" className="bg-card">$1,500 - $3,500</option>
                    <option value="$3,500 - $10,000+" className="bg-card">$3,500 - $10,000+</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Desired Timeline</label>
                  <select
                    className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="ASAP (within 1-2 weeks)" className="bg-card">ASAP (within 1-2 weeks)</option>
                    <option value="2-4 weeks" className="bg-card">2-4 weeks</option>
                    <option value="1-2 months" className="bg-card">1-2 months</option>
                    <option value="Flexible" className="bg-card">Flexible</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-foreground">Tell me about what you are building *</label>
                <Textarea
                  required
                  rows={4}
                  placeholder="Outline your application goals, target audience, preferred tech stack, and any existing design/code."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={!details}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Inquiry
                </Button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  )
}
