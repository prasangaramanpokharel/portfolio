"use client"

import * as React from "react"
import { ArrowRightGlassIcon as ArrowRight } from "@thesvg/ui-react/arrow-right"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { CpuGlassIcon as Cpu } from "@thesvg/ui-react/cpu"
import { GlobeGlassIcon as Globe } from "@thesvg/ui-react/globe"
import { LayersGlassIcon as Layers } from "@thesvg/ui-react/layers"
import { ServerGlassIcon as Server } from "@thesvg/ui-react/server"
import { Share2GlassIcon as Share2 } from "@thesvg/ui-react/share-2"
import { CircleCheckGlassIcon } from "@thesvg/ui-react/circle-check"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/reui/alert"
import { DEFAULT_ONCHAIN_PLANS, type OnchainPlan } from "@/lib/onchain-config"
import { cn } from "@/lib/utils"

const ICON_MAP = {
  globe: Globe,
  layers: Layers,
  cpu: Cpu,
  server: Server,
} as const

const WEBSITE_CATEGORIES = [
  "Portfolio / Personal Site",
  "SaaS / Web Application",
  "E-Commerce Store",
  "Landing Page / Product",
  "Blog / Publication",
  "Web3 / DAO / Token App",
  "Business / Corporate",
  "Other",
]

export function MissionOnchainForm({
  shareUrl = "https://prasangapokharel.com.np/platform-onchain/create",
  showSeoHighlights = false,
}: {
  shareUrl?: string
  showSeoHighlights?: boolean
}) {
  const nameId = React.useId()
  const emailId = React.useId()
  const existingSwitchId = React.useId()
  const urlId = React.useId()
  const categoryId = React.useId()
  const notesId = React.useId()

  const [plans, setPlans] = React.useState<OnchainPlan[]>(
    DEFAULT_ONCHAIN_PLANS.filter((p) => p.enabled)
  )
  const [selectedPlanId, setSelectedPlanId] = React.useState<string>("fullstack-motoko")
  const [fullName, setFullName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [hasExistingWebsite, setHasExistingWebsite] = React.useState(false)
  const [websiteUrl, setWebsiteUrl] = React.useState("")
  const [websiteCategory, setWebsiteCategory] = React.useState("Portfolio / Personal Site")
  const [requirementNote, setRequirementNote] = React.useState("")

  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null)
  const [submitted, setSubmitted] = React.useState(false)

  React.useEffect(() => {
    let active = true
    fetch("/api/onchain/config")
      .then((res) => res.json())
      .then((data) => {
        if (!active || !Array.isArray(data?.plans)) return
        const enabledPlans = (data.plans as OnchainPlan[]).filter((p) => p.enabled)
        if (enabledPlans.length > 0) {
          setPlans(enabledPlans)
          setSelectedPlanId((prev) =>
            enabledPlans.some((p) => p.id === prev) ? prev : enabledPlans[0].id
          )
        }
      })
      .catch(() => {
        // Keep default plans if config fetch fails
      })
    return () => {
      active = false
    }
  }, [])

  const selectedPlan = React.useMemo(
    () => plans.find((p) => p.id === selectedPlanId) ?? plans[0] ?? DEFAULT_ONCHAIN_PLANS[0],
    [plans, selectedPlanId]
  )

  const shareOnXHref = React.useMemo(() => {
    const summaryLines = plans
      .map((p) => `- ${p.title}: $${p.price}`)
      .join("\n")
    const text = encodeURIComponent(
      `Mission Onchain: Move your website & backend on-chain to ICP.\n\n${summaryLines}\n\nSubmit your project:`
    )
    const encodedUrl = encodeURIComponent(shareUrl)
    return `https://x.com/intent/tweet?text=${text}&url=${encodedUrl}`
  }, [plans, shareUrl])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    if (!fullName.trim() || !email.trim() || !requirementNote.trim()) {
      setErrorMessage("Please complete your full name, email address, and requirement note.")
      return
    }

    if (hasExistingWebsite && !websiteUrl.trim()) {
      setErrorMessage("Please enter your existing website URL or turn off the existing website option.")
      return
    }

    setIsSubmitting(true)

    const priceLabel = `$${selectedPlan.price}`
    const compiledDetails = [
      `Mission Onchain Package: ${selectedPlan.title} (${priceLabel})`,
      `Website Category: ${websiteCategory}`,
      hasExistingWebsite ? `Existing Website URL: ${websiteUrl.trim()}` : "Existing Website: No (New build)",
      "",
      "Requirement Note:",
      requirementNote.trim(),
    ].join("\n")

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: `Mission Onchain - ${selectedPlan.title}`,
          name: fullName.trim(),
          email: email.trim(),
          budget: priceLabel,
          timeline: "Mission Onchain",
          details: compiledDetails,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.error || "Unable to submit your request right now.")
      }

      setSubmitted(true)
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong while submitting. Please retry."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrorMessage(null)
    setFullName("")
    setEmail("")
    setHasExistingWebsite(false)
    setWebsiteUrl("")
    setRequirementNote("")
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-12 flex flex-col gap-5 sm:gap-7">
        {/* Top Offer Bar (No Back Button) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Badge variant="default">Limited Launch Offer</Badge>
            <Badge variant="outline">From $50 Flat</Badge>
          </div>

          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <a
                href={shareOnXHref}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Share2 className="size-4" aria-hidden="true" />
            <span>Share Offer</span>
          </Button>
        </div>

        {/* Offer Spine Header */}
        <header className="flex flex-col gap-3">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Move Your Website &amp; Backend On-Chain Today
          </h1>

          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Lock in flat one-time migration pricing to Internet Computer (ICP) canisters and eliminate monthly cloud hosting bills for good.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
              <Check className="size-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>Zero monthly server fees</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
              <Check className="size-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>48–72h fast delivery</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
              <Check className="size-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>Motoko &amp; Rust canisters</span>
            </span>
          </div>
        </header>

        {/* Main Intake Card */}
        {submitted ? (
          <Card>
            <CardContent className="pt-6 flex flex-col items-center text-center gap-4">
              <CircleCheckGlassIcon
                size={36}
                className="text-primary"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Mission Onchain Request Received
                </h2>
                <p className="text-sm text-muted-foreground max-w-md">
                  Thank you, {fullName}. I will contact you at {email} shortly.
                </p>
              </div>

              <div className="w-full max-w-md rounded-xl border border-border bg-muted/30 px-4 py-3 flex flex-col gap-1 text-left">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-foreground">{selectedPlan.title}</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    ${selectedPlan.price}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  Category: {websiteCategory}
                </span>
                {hasExistingWebsite && websiteUrl && (
                  <span className="text-xs text-muted-foreground truncate">
                    URL: {websiteUrl}
                  </span>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
              <Button type="button" variant="outline" onClick={handleReset}>
                Submit Another Request
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a
                    href={shareOnXHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Share2 className="size-4" aria-hidden="true" />
                <span>Share Mission Onchain on X</span>
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>Claim Your On-Chain Offer</CardTitle>
                  <Badge variant="secondary" className="tabular-nums">
                    One-time ${selectedPlan.price}
                  </Badge>
                </div>
                <CardDescription>
                  Pick your package and submit your details to lock in this launch rate.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-4 sm:gap-6">
                {/* Package Selector */}
                <div className="flex flex-col gap-2.5 sm:gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-sm font-medium text-foreground">
                      Select Package &amp; Backend
                    </Label>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      Selected: ${selectedPlan.price}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    {plans.map((plan) => {
                      const Icon = ICON_MAP[plan.iconName] ?? Globe
                      const isSelected = plan.id === selectedPlan.id
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlanId(plan.id)}
                          aria-pressed={isSelected}
                          className={cn(
                            "flex flex-col gap-1.5 rounded-xl border p-3 sm:p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isSelected
                              ? "border-primary bg-primary/5"
                              : "border-border bg-card hover:bg-muted/40"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <Icon
                                className={cn(
                                  "size-4 shrink-0",
                                  isSelected ? "text-primary" : "text-muted-foreground"
                                )}
                                aria-hidden="true"
                              />
                              <span className="text-sm font-semibold text-foreground truncate">
                                {plan.title}
                              </span>
                            </div>
                            <span className="text-sm font-bold text-foreground tabular-nums shrink-0">
                              ${plan.price}
                            </span>
                          </div>

                          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 sm:line-clamp-none">
                            {plan.subtitle}
                          </p>

                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            {plan.tag ? (
                              <Badge variant="secondary">{plan.tag}</Badge>
                            ) : (
                              <span className="text-xs text-muted-foreground">Flat rate</span>
                            )}
                            {isSelected && (
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                                <Check className="size-3.5" aria-hidden="true" />
                                <span>Selected</span>
                              </span>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <Separator />

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={nameId}>Full Name</Label>
                    <Input
                      id={nameId}
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="text-base sm:text-sm"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={emailId}>Email Address</Label>
                    <Input
                      id={emailId}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="text-base sm:text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Existing Website Toggle & Category */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border p-2.5 sm:p-3">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <Label htmlFor={existingSwitchId} className="text-sm font-medium">
                        Already have a website?
                      </Label>
                      <span className="text-xs text-muted-foreground">
                        Turn on to enter your live URL.
                      </span>
                    </div>
                    <Switch
                      id={existingSwitchId}
                      checked={hasExistingWebsite}
                      onCheckedChange={setHasExistingWebsite}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {hasExistingWebsite && (
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor={urlId}>Existing Website URL</Label>
                        <Input
                          id={urlId}
                          type="url"
                          inputMode="url"
                          autoComplete="url"
                          placeholder="https://yourwebsite.com"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          className="text-base sm:text-sm"
                          required={hasExistingWebsite}
                        />
                      </div>
                    )}

                    <div
                      className={cn(
                        "flex flex-col gap-1.5",
                        !hasExistingWebsite && "sm:col-span-2"
                      )}
                    >
                      <Label htmlFor={categoryId}>Website Category</Label>
                      <Select
                        value={websiteCategory}
                        onValueChange={(val) => {
                          if (val) setWebsiteCategory(val)
                        }}
                      >
                        <SelectTrigger id={categoryId} className="w-full">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent align="start">
                          {WEBSITE_CATEGORIES.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Requirement Note */}
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={notesId}>Requirement Note</Label>
                  <Textarea
                    id={notesId}
                    rows={3}
                    placeholder="Describe your stack, features, or what you want moved on-chain..."
                    value={requirementNote}
                    onChange={(e) => setRequirementNote(e.target.value)}
                    className="text-base sm:text-sm"
                    required
                  />
                </div>

                {/* Error Alert */}
                {errorMessage && (
                  <Alert variant="destructive" role="status" aria-live="polite">
                    <AlertTitle>Submission Error</AlertTitle>
                    <AlertDescription>{errorMessage}</AlertDescription>
                  </Alert>
                )}
              </CardContent>

              <CardFooter className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t pt-4">
                <div className="flex items-center justify-between sm:flex-col sm:items-start gap-0.5 w-full sm:w-auto">
                  <span className="text-sm font-semibold text-foreground tabular-nums">
                    Total: ${selectedPlan.price}
                  </span>
                  <span className="text-xs text-muted-foreground truncate">
                    {selectedPlan.title}
                  </span>
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                  <span>
                    {isSubmitting
                      ? "Placing Order..."
                      : `Order Now — $${selectedPlan.price}`}
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </CardFooter>
            </Card>
          </form>
        )}

        {showSeoHighlights && (
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card size="sm">
              <CardHeader>
                <CardTitle>ICP Asset Canisters</CardTitle>
                <CardDescription>
                  Serve Next.js, React, and static web assets directly from smart contracts with certified HTTPS.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle>Motoko &amp; Rust Backends</CardTitle>
                <CardDescription>
                  Choose ergonomic Motoko canisters or high-throughput Rust CDK backends with persistent on-chain state.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle>Reverse Gas Model</CardTitle>
                <CardDescription>
                  Visitors browse your decentralized web app with zero wallet popups and zero gas fees.
                </CardDescription>
              </CardHeader>
            </Card>
          </section>
        )}
      </div>
    </div>
  )
}
