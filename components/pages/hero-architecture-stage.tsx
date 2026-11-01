"use client"

import React, { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Cpu, Layers, ShieldCheck, GitBranch, Activity, Zap } from "lucide-react"
import { Stage, Window, Bar, Collapse, Spinner, Badge, type Act } from "@/components/stageshow"
import "./hero-architecture-stage.css"

type EngineState = {
  open: boolean
  ready: boolean
  p99: number
  rps: number
}

const initial: EngineState = {
  open: false,
  ready: false,
  p99: 42.0,
  rps: 1200,
}

async function script(a: Act<EngineState>) {
  await a.wait(800)
  a.mark("dispatch")
  a.put({ open: true })
  for (let t = 1; t <= 4; t++) {
    await a.wait(460)
    a.put({
      p99: Math.round((42 - t * 7.55) * 10) / 10,
      rps: 1200 + t * 5900,
    })
  }
  await a.wait(260)
  a.mark("healthy")
  a.put({ ready: true, p99: 11.8, rps: 24800 })
  await a.wait(2400)
  // The list moves by its height, closing gracefully
  a.put({ open: false })
  await a.wait(700)
  await a.snap({ ready: false, p99: 42.0, rps: 1200 })
}

const OLD_JOBS = [
  { msg: "ICP Canister Consensus", hash: "canister#0x89f", when: "4m ago", t: "18.4ms" },
  { msg: null, hash: null, when: null, t: null },
  { msg: null, hash: null, when: null, t: null },
]

export function HeroArchitectureStage() {
  return (
    <div className="has-stage w-full select-none" data-slot="hero-stageshow-container">
      <Stage<EngineState>
        width={630}
        height={390}
        compact={{ below: 768, width: 348, height: 380 }}
        theme="dark"
        initial={initial}
        poster={{ open: true, ready: true, p99: 11.8, rps: 24800 }}
        script={script}
      >
        {(s, _rect, layout) => (
          <div className="relative size-full">
            <Window
              url="mesh.prasangapokharel.com.np"
              className="has-win"
              sidebarWidth={140}
              sidebar={layout === "compact" ? undefined : <Side />}
              lights="color"
            >
              <div className="has-body">
                <header className="has-head">
                  <div className="has-title">High-Throughput Concurrency</div>
                  <span className="has-cluster">
                    <Bar w={10} h={10} r={3} tone={3} />
                    edge-mesh-us / v1.24
                  </span>
                </header>

                <div className="has-list">
                  <Collapse open={s.open} reveal="drop">
                    <PipelineRow
                      lead
                      msg="Parallel Neural Rerank"
                      hash="go-worker#8b4"
                      when="Just now"
                      status={
                        <Badge
                          tone={s.ready ? "success" : "neutral"}
                          className="has-badge"
                          icon={<StatusMark ready={s.ready} />}
                        >
                          <StatusLabel ready={s.ready} />
                        </Badge>
                      }
                      time={`${s.p99.toFixed(1)}ms`}
                      current={s.ready}
                    />
                  </Collapse>

                  {OLD_JOBS.map((row, idx) =>
                    row.msg ? (
                      <PipelineRow
                        key={idx}
                        msg={row.msg}
                        hash={row.hash!}
                        when={row.when!}
                        status={
                          <Badge
                            tone="neutral"
                            className="has-badge opacity-75"
                            icon={<StatusMark ready />}
                          >
                            Healthy
                          </Badge>
                        }
                        time={row.t!}
                        current={!(s.open && s.ready)}
                      />
                    ) : (
                      <div key={idx} className="has-row has-row--filler">
                        <span className="has-lines">
                          <Bar w={[160, 130][idx - 1]} h={8} r={4} tone={2} />
                          <Bar w={90} h={6} r={3} tone={1} />
                        </span>
                        <Bar w={50} h={18} r={9} tone={1} />
                        <Bar w={26} h={7} r={3.5} tone={1} />
                      </div>
                    )
                  )}
                </div>
              </div>
            </Window>

            {/* Specular Liquid Glass Satellite Pill */}
            <div className="has-satellite">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
                </span>
                32 goroutines
              </span>
              <span className="opacity-40">•</span>
              <span className="text-zinc-300">0 alloc/op</span>
              <span className="opacity-40">•</span>
              <span className="text-zinc-400">p99: {s.p99.toFixed(1)}ms</span>
            </div>
          </div>
        )}
      </Stage>
    </div>
  )
}

function Side() {
  return (
    <div className="has-side">
      <div className="has-nav" data-active="true">
        <Cpu className="size-3.5 text-emerald-400 shrink-0" />
        <span>Go Cluster</span>
      </div>
      <div className="has-nav">
        <Layers className="size-3.5 text-zinc-400 shrink-0" />
        <span>AI Pipelines</span>
      </div>
      <div className="has-nav">
        <ShieldCheck className="size-3.5 text-zinc-400 shrink-0" />
        <span>Canisters</span>
      </div>
    </div>
  )
}

function StatusMark({ ready }: { ready: boolean }) {
  return (
    <span className="has-mark" data-ready={ready ? "true" : undefined}>
      <Spinner size={8} />
      <i className="has-dot" />
    </span>
  )
}

function StatusLabel({ ready }: { ready: boolean }) {
  const words = useRef<HTMLSpanElement[]>([])
  const [w, setW] = useState<number[]>([])

  useLayoutEffect(() => {
    setW(words.current.map((e) => (e ? e.offsetWidth : 0)))
  }, [])

  const on = ready ? 1 : 0
  const shrink = w.length === 2 && w[on]! < w[1 - on]!

  return (
    <span
      className="has-label"
      data-shrink={shrink ? "true" : undefined}
      style={w.length ? { width: w[on] } : undefined}
    >
      {["Running", "Healthy"].map((txt, idx) => (
        <span
          key={txt}
          ref={(el) => {
            if (el) words.current[idx] = el
          }}
          className="has-word"
          data-on={idx === on ? "true" : undefined}
        >
          {txt}
        </span>
      ))}
    </span>
  )
}

function PipelineRow({
  lead,
  msg,
  hash,
  when,
  status,
  time,
  current,
}: {
  lead?: boolean
  msg: string
  hash: string
  when: string
  status: ReactNode
  time: ReactNode
  current: boolean
}) {
  return (
    <div className="has-row" data-lead={lead ? "true" : undefined}>
      <span className="has-lines">
        <span className="has-msg">
          {msg}
          <span className="has-current" data-on={current ? "true" : undefined}>
            Live
          </span>
        </span>
        <span className="has-meta">
          <span className="has-meta__item font-mono text-[10.5px]">
            <GitBranch className="size-3" />
            {hash}
          </span>
          <span className="has-when">{when}</span>
        </span>
      </span>
      {status}
      <span className="has-time">{time}</span>
    </div>
  )
}
