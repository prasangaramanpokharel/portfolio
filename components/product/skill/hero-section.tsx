"use client"

import * as React from "react"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { Button } from "@/components/ui/button"
import { ShineBorder } from "@/components/ui/shine-border"

// Exact Official Vector Brand Icons Provided for AI Coding Agents
const AGENT_PLATFORMS = [
  {
    name: "Claude Code",
    icon: (
      <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600">
        <path
          fill="#D97757"
          fillRule="evenodd"
          d="M525 273.7h75v77.6h-75V427h-37.2v73H450v-73h-37.2v73H375v-73H225v73h-37.8v-73H150v73h-37.8v-73H75v-75.7H0v-77.6h75V125h450zm-375 0h37.2v-71.1H150zm262.8 0H450v-71.1h-37.2z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "Cursor IDE",
    icon: (
      <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600">
        <mask
          id="devicon-cursor-icon-1-a"
          width="525"
          height="600"
          x="37"
          y="0"
          maskUnits="userSpaceOnUse"
          style={{ maskType: "luminance" }}
        >
          <path fill="#fff" d="M37 0h525v600H37z" />
        </mask>
        <g mask="url(#devicon-cursor-icon-1-a)">
          <path
            fill="#72716d"
            d="m299.5 300 260 150.1a19 19 0 0 1-6.8 6.8l-243 140.4a20 20 0 0 1-20.4 0l-243-140.4a19 19 0 0 1-6.8-6.8z"
          />
          <path
            fill="#55544f"
            d="M299.5 0v300l-260 150.1A19 19 0 0 1 37 441V159a19 19 0 0 1 9.3-16l243-140.4A20 20 0 0 1 299.5 0"
          />
          <path
            fill="#43413c"
            d="M559.5 149.9a19 19 0 0 0-6.8-6.8L309.7 2.7A20 20 0 0 0 299.5 0v300l260 150.1a19 19 0 0 0 2.5-9.2V159q0-5-2.5-9.2z"
          />
          <path
            fill="#d6d5d2"
            d="M541.3 160.4a9 9 0 0 1 0 8.7l-236 408.8c-1.6 2.8-5.8 1.7-5.8-1.5V307a12 12 0 0 0-1.6-6z"
          />
          <path
            fill="#fff"
            d="M541.3 160.4 298 300.9a12 12 0 0 0-4.4-4.4L60.2 161.8c-2.8-1.6-1.6-5.8 1.5-5.8h472c3.4 0 6.2 1.8 7.6 4.4"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "OpenCode",
    icon: (
      <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600">
        <g fillRule="evenodd">
          <path fill="#CFCECD" d="M420 480H180V240h240z" />
          <path
            className="fill-zinc-800 dark:fill-zinc-200"
            d="M420 120H180v360h240zm120 480H60V0h480z"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "Google Antigravity",
    icon: (
      <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600">
        <mask
          id="devicon-google-antigravity-icon-12-a"
          width="618"
          height="579.4"
          x="0"
          y="23.6"
          maskUnits="userSpaceOnUse"
        >
          <path
            fill="#fff"
            d="M543.8 563.8c33.5 25.1 83.7 8.4 37.7-37.7-138.2-134-108.9-502.5-280.6-502.5S158.5 392.1 20.4 526.1C-30 576.4 24.6 589 58 563.8c129.8-88 121.4-242.9 242.8-242.9s113 155 242.9 242.9"
          />
        </mask>
        <g mask="url(#devicon-google-antigravity-icon-12-a)">
          <g filter="url(#devicon-google-antigravity-icon-13-b)">
            <path
              fill="#FFE432"
              d="M-25.5-101.2C-35.6-11.4 41.7 71.1 147.3 83.1S346.8 32 357-57.7 289.8-230 184.2-242-15.3-191-25.5-101.2"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-14-c)">
            <path
              fill="#FC413D"
              d="M381.7 192.3c26.5 114 142.3 184.4 258.7 157.3 116.5-27 189.4-141.3 163-255.2C776.8-19.6 661-90 544.5-63S355.3 78.4 381.7 192.3"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-15-d)">
            <path
              fill="#00B95C"
              d="M-311 268.7c33.4 117.6 184 177.8 336.3 134.5s248.6-173.7 215.2-291.3S56.5-66-95.8-22.6s-248.7 173.8-215.3 291.3"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-16-e)">
            <path
              fill="#00B95C"
              d="M-311 268.7c33.4 117.6 184 177.8 336.3 134.5s248.6-173.7 215.2-291.3S56.5-66-95.8-22.6s-248.7 173.8-215.3 291.3"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-17-f)">
            <path
              fill="#00B95C"
              d="M-190.2 366.2c83.8 85.6 228.2 80.2 322.4-12.1 94.3-92.3 102.7-236.5 18.9-322C67.3-53.7-77.1-48.3-171.3 44c-94.3 92.3-102.7 236.5-18.9 322"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-18-g)">
            <path
              fill="#3186FF"
              d="M248.3 689c26 112.1 134.6 182.6 242.5 157.6 108-25.1 174.3-136.3 148.3-248.3S504.5 415.7 396.6 440.8 222.3 577 248.3 689"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-19-h)">
            <path
              fill="#FBBC04"
              d="M64.3-206C9.8-84.6 69.4 60.4 197.5 117.9S473.5 123.5 528 2s-5-266.3-133.2-323.7-276-5.7-330.5 115.7"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-20-i)">
            <path
              fill="#3186FF"
              d="M-81.7 965.8C-213.6 914 12 487.8 68 345s208.4-216.6 340.3-164.8 288.4 337 232.3 479.9S50.3 1017.6-81.7 965.8"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-21-j)">
            <path
              fill="#749BFF"
              d="M717.7 435.4c-35.3 41.2-127.5 20.2-205.8-47-78.4-67.1-113.3-155-78-196.2s127.5-20.2 205.9 47c78.4 67.1 113.3 155 78 196.2"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-22-k)">
            <path
              fill="#FC413D"
              d="M454 225.5c145.3 98.3 312.6 104.8 373.7 14.5S820.6-3.2 675.3-101.5s-312.6-104.7-373.7-14.4 7.2 243.2 152.5 341.4"
            />
          </g>
          <g filter="url(#devicon-google-antigravity-icon-23-l)">
            <path
              fill="#FFEE48"
              d="M-22.9 65.7c-36 86.8-24.2 174.2 26.3 195.1S124 228.3 160 141.5s24.2-174.2-26.3-195.1S13.1-21.1-22.9 65.7"
            />
          </g>
        </g>
        <defs>
          <filter
            id="devicon-google-antigravity-icon-13-b"
            width="495.9"
            height="439.7"
            x="-82.2"
            y="-299.3"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="27.9" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-14-c"
            width="972.5"
            height="964.1"
            x="106.3"
            y="-338.7"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="135" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-15-d"
            width="1023.9"
            height="912.9"
            x="-547.2"
            y="-266.1"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="114.8" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-16-e"
            width="1023.9"
            height="912.9"
            x="-547.2"
            y="-266.1"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="114.8" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-17-f"
            width="915.8"
            height="914.9"
            x="-477.5"
            y="-258.3"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="114.8" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-18-g"
            width="838.3"
            height="852.2"
            x="24.5"
            y="217.6"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="109.1" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-19-h"
            width="899.5"
            height="881.9"
            x="-153.6"
            y="-542.9"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="98.8" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-20-i"
            width="1127.8"
            height="1163.1"
            x="-299"
            y="-12.9"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="88.3" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-21-j"
            width="627.4"
            height="601.4"
            x="262.1"
            y="13.1"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="79" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-22-k"
            width="837.7"
            height="750.2"
            x="145.8"
            y="-313.1"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="66.7" />
          </filter>
          <filter
            id="devicon-google-antigravity-icon-23-l"
            width="554.8"
            height="653.8"
            x="-208.9"
            y="-223.3"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_111_52" stdDeviation="82.6" />
          </filter>
        </defs>
      </svg>
    ),
  },
  {
    name: "Windsurf",
    icon: (
      <svg
        className="w-5 h-5 fill-current text-foreground"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 600 600"
      >
        <path
          d="M594.5 125.1h-5.7a54.7 54.7 0 0 0-54.5 54.9v122.8a44.5 44.5 0 0 1-44 44.4 46 46 0 0 1-36.8-19.3L329.2 148.8A55 55 0 0 0 284 125a55 55 0 0 0-53.9 54.3v123.5a44.3 44.3 0 0 1-80.8 25L10.2 127.5A5.6 5.6 0 0 0 0 130.8v107.1q.1 8.2 4.7 15.1l136.9 197.2a54.2 54.2 0 0 0 99.9-29.5V297.3a44 44 0 0 1 44-44.3c14.7 0 28.4 7.2 36.8 19.3l124.3 179A54 54 0 0 0 492 475c29 0 53.8-24.3 53.8-54.3V297.2a44 44 0 0 1 44-44.3h4.8c3 0 5.5-2.5 5.5-5.6V130.6a5.5 5.5 0 0 0-5.5-5.5z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "GitHub Copilot",
    icon: <i className="devicon-github-original text-xl leading-none" />,
  },
]

export function SkillHeroSection() {
  const [copied, setCopied] = React.useState(false)
  const defaultCommand = "npx skillfullstack add nextjs"

  const handleCopy = () => {
    navigator.clipboard.writeText(defaultCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative pt-10 pb-14 md:pt-16 md:pb-20 border-b border-border/40 bg-background overflow-hidden">
      {/* Subtle background tech grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10">
        {/* Top Badges & Live Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-medium">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>npm: skillfullstack@1.0.4</span>
            <span className="text-muted-foreground">•</span>
            <span>31 Verified Skills</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://www.npmjs.com/package/skillfullstack"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-border/60 bg-muted/40 hover:bg-muted font-mono text-xs transition-colors"
            >
              <i className="devicon-npm-original-wordmark colored text-lg leading-none" />
              <span>v1.0.4</span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
            </a>

            <a
              href="https://github.com/prasangaramanpokharel/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-border/60 bg-muted/40 hover:bg-muted font-mono text-xs transition-colors"
            >
              <i className="devicon-github-original text-sm leading-none" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
            </a>
          </div>
        </div>

        {/* Short, Clean H1 Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Blocky Banner with Short, Clean Headline */}
          <div className="lg:col-span-7 space-y-3 font-mono">
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground uppercase select-none leading-none">
                SKILLS
              </h1>
              <p className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase">
                The Open Agent Skills Ecosystem
              </p>
            </div>

            <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed pt-1">
              Zero-hallucination engineering skills for AI coding agents. 31 enterprise skills, 400+ bundled vendor docs, and native slash commands for Claude Code, Cursor, Antigravity, and Copilot.
            </p>
          </div>

          {/* Right Editorial Block directly from skills.sh */}
          <div className="lg:col-span-5 border-l-2 border-border/60 pl-6 space-y-3">
            <p className="text-base sm:text-lg font-medium text-foreground/90 leading-snug">
              &quot;Skills are reusable capabilities for AI agents. Install them with a single command to enhance your agents with access to procedural knowledge.&quot;
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Conforms to Open Agent Skills Standard (<code className="text-foreground">SKILL.md</code>)</span>
            </div>
          </div>
        </div>

        {/* TRY IT NOW & AVAILABLE AGENTS Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          {/* Try It Now Box with ShineBorder */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              TRY IT NOW
            </span>

            <div className="relative rounded-xl border border-border/80 bg-card overflow-hidden shadow-sm">
              <ShineBorder
                borderWidth={1.5}
                duration={10}
                shineColor={["#A07CFE", "#6366F1", "#38BDF8"]}
              />
              <div className="p-3 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm bg-muted/30">
                <div className="flex items-center gap-2 overflow-x-auto">
                  <span className="text-muted-foreground select-none">$</span>
                  <span className="text-foreground font-semibold">{defaultCommand}</span>
                </div>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopy}
                  className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground shrink-0"
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Available for These Agents with Official Exact SVGs */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              AVAILABLE FOR THESE AGENTS
            </span>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 py-2.5 px-4 rounded-xl border border-border/40 bg-card/60">
              {AGENT_PLATFORMS.map((agent) => (
                <div
                  key={agent.name}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group cursor-default"
                  title={agent.name}
                >
                  <div className="p-0.5 rounded group-hover:scale-110 transition-transform flex items-center justify-center">
                    {agent.icon}
                  </div>
                  <span className="text-xs font-mono hidden sm:inline">{agent.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
