"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const NODES = ["LLM", "AGENTS", "TOOLS", "MEMORY", "RAG", "APIS", "DATA"] as const;

const FOCUS = [
  {
    title: "Agentic workflows",
    body: "Orchestration agents that plan a task, invoke tools, pass context between stages and surface intermediate output — built in production at Dentsu and in the FinWise assistant.",
  },
  {
    title: "Retrieval that holds up",
    body: "Document processing, embeddings and semantic retrieval over Qdrant, with the retrieved context wired into real LLM calls instead of a demo notebook.",
  },
  {
    title: "Reliability over razzle",
    body: "Policy checks, deterministic evaluation, provider failover and traces. An agent is only useful if you can explain what it did.",
  },
  {
    title: "Developer tooling",
    body: "Streaming responses over SSE, typed contracts, CLI job queues and query-plan visualisers — the unglamorous layer that makes AI features shippable.",
  },
];

/** Static agent-topology diagram (340x300 viewBox space, centre LLM hub). */
const NODE_POS: Record<(typeof NODES)[number], { x: number; y: number; gold?: boolean }> = {
  LLM: { x: 170, y: 150, gold: true },
  AGENTS: { x: 62, y: 66 },
  TOOLS: { x: 280, y: 60 },
  MEMORY: { x: 56, y: 236 },
  RAG: { x: 282, y: 242 },
  APIS: { x: 170, y: 34 },
  DATA: { x: 172, y: 268 },
};

function TopologyDiagram() {
  const centre = NODE_POS.LLM;
  return (
    <svg viewBox="0 0 340 300" className="h-full w-full" role="img" aria-label="Agent topology: LLM hub connected to agents, tools, memory, RAG, APIs and data">
      <defs>
        <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d9a441" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#d9a441" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={centre.x} cy={centre.y} r={86} fill="url(#hub-glow)" aria-hidden />
      <circle cx={centre.x} cy={centre.y} r={58} fill="none" stroke="#2a313e" strokeDasharray="3 6" aria-hidden />
      <circle cx={centre.x} cy={centre.y} r={88} fill="none" stroke="#1b2029" aria-hidden />

      {/* spokes */}
      {NODES.filter((n) => n !== "LLM").map((n) => {
        const p = NODE_POS[n];
        return (
          <line
            key={`link-${n}`}
            x1={centre.x} y1={centre.y} x2={p.x} y2={p.y}
            stroke="#3a4353" strokeWidth={n === "AGENTS" || n === "RAG" ? 1.4 : 1}
            className="transition-colors duration-300"
            aria-hidden
          />
        );
      })}

      {/* nodes */}
      {NODES.map((n) => {
        const p = NODE_POS[n];
        const hub = n === "LLM";
        return (
          <g key={n} className="group cursor-default">
            <circle
              cx={p.x} cy={p.y} r={hub ? 30 : 21}
              fill={hub ? "#17130a" : "#0d1015"}
              stroke={hub ? "#d9a441" : "#39424f"}
              strokeWidth={hub ? 1.6 : 1.2}
              className="transition-all duration-300 group-hover:stroke-gold"
            />
            <circle cx={p.x} cy={p.y} r={hub ? 3.2 : 2.2} fill={hub ? "#eec97e" : "#7f8fa8"} aria-hidden />
            <text
              x={p.x} y={p.y + (hub ? 20 : 16)}
              textAnchor="middle" fontSize={hub ? 10.5 : 8.5} letterSpacing={1.2}
              fill={hub ? "#eec97e" : "#a3adb9"}
              fontFamily="ui-monospace, monospace" fontWeight={hub ? 600 : 400}
            >
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function AiSection() {
  return (
    <section id="ai" aria-label="Building with AI" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-steel/[0.05] to-transparent" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          index="05"
          label="Building with AI"
          title={
            <>
              Agents, retrieval and the <span className="text-gradient">systems around them.</span>
            </>
          }
          description="AI development is the current centre of gravity: agentic workflows, RAG pipelines, LLM applications — and the engineering discipline that keeps them dependable."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_440px]">
          {/* focus cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {FOCUS.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.07}>
                <article className="metal-surface group relative h-full overflow-hidden rounded-2xl border border-edge p-5 transition-colors hover:border-gold/35">
                  <span
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                  <h3 className="text-base font-medium tracking-tight text-fg">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-dim">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* topology diagram */}
          <Reveal delay={0.12}>
            <div className="metal-surface relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-edge">
              <div className="pointer-events-none absolute inset-0 grid-bg-fine opacity-40" />
              <div className="relative h-full p-4 pb-24 sm:p-5">
                <TopologyDiagram />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/95 via-void/70 to-transparent px-5 pt-14 pb-5">
                <p className="mb-3 font-mono text-[10px] tracking-[0.24em] text-mute uppercase">
                  agent topology
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {NODES.map((n) => (
                    <span
                      key={n}
                      className={cn(
                        "rounded-md border px-2 py-1 font-mono text-[10px] tracking-[0.14em]",
                        n === "LLM"
                          ? "border-gold/45 bg-gold/10 text-gold-bright"
                          : "border-edge-2 bg-ink/90 text-dim",
                      )}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* proof strip */}
        <Reveal delay={0.1} className="mt-5">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge md:grid-cols-3">
            {[
              {
                k: "production",
                v: "Agentic AI platform @ Dentsu",
                d: "Orchestration agent, SSE streaming, RAG with Qdrant.",
              },
              {
                k: "shipped",
                v: "FinWise multi-agent finance core",
                d: "FastAPI + LangGraph specialist agents with provider failover.",
              },
              {
                k: "shipped",
                v: "Policy-driven weather agent",
                d: "LangGraph + live Open-Meteo data with deterministic policy checks.",
              },
            ].map((s) => (
              <div key={s.v} className="bg-panel/80 p-5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  {s.k}
                </p>
                <p className="mt-2 text-sm font-medium text-fg">{s.v}</p>
                <p className="mt-1.5 text-sm text-mute">{s.d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
