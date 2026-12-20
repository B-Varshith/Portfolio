"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SignalMark } from "@/components/ui/SignalMark";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/cn";

const STATS = [
  { value: "470", label: "CF problems solved" },
  { value: "1641", label: "Codeforces peak" },
  { value: "26", label: "public repos" },
  { value: "2027", label: "B.Tech, IIIT Dharwad" },
];

/** Gotham skyline silhouette — flat shapes, no image assets. */
const BUILDINGS: Array<{ x: number; w: number; h: number }> = [
  { x: 0, w: 70, h: 120 }, { x: 62, w: 44, h: 190 }, { x: 100, w: 80, h: 96 },
  { x: 174, w: 38, h: 230 }, { x: 206, w: 66, h: 140 }, { x: 266, w: 34, h: 96 },
  { x: 294, w: 88, h: 205 }, { x: 376, w: 46, h: 128 }, { x: 416, w: 74, h: 252 },
  { x: 484, w: 36, h: 110 }, { x: 514, w: 84, h: 176 }, { x: 592, w: 42, h: 238 },
  { x: 628, w: 70, h: 104 }, { x: 692, w: 36, h: 196 }, { x: 722, w: 82, h: 132 },
  { x: 798, w: 44, h: 216 }, { x: 836, w: 68, h: 118 }, { x: 898, w: 38, h: 186 },
  { x: 930, w: 70, h: 98 }, { x: 994, w: 46, h: 164 }, { x: 1034, w: 66, h: 224 },
  { x: 1094, w: 40, h: 128 }, { x: 1128, w: 72, h: 182 },
];

function Skyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 260"
      preserveAspectRatio="none"
      aria-hidden
      className={className}
    >
      {BUILDINGS.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={260 - b.h} width={b.w} height={b.h} fill="#07090c" />
          {i % 4 === 1 && (
            <rect x={b.x + b.w / 2 - 0.75} y={260 - b.h - 18} width={1.5} height={18} fill="#07090c" />
          )}
          {/* a few lit windows, kept barely-there */}
          {i % 3 === 0 && (
            <>
              <rect x={b.x + 8} y={260 - b.h + 22} width={5} height={7} fill="#d9a441" opacity={0.1} />
              <rect x={b.x + b.w - 16} y={260 - b.h + 52} width={5} height={7} fill="#c3cad6" opacity={0.07} />
            </>
          )}
        </g>
      ))}
      <rect x={0} y={258} width={1200} height={2} fill="#12161e" />
    </svg>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* ── atmosphere ─────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(75%_65%_at_50%_42%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-0 radial-fade" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />

      {/* the signal: gold disc + emblem watermark, top right */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] hidden h-[34rem] w-[34rem] sm:block" aria-hidden>
        <div className="signal-glow absolute inset-0 rounded-full" />
        <SignalMark className="absolute top-1/2 left-1/2 w-[24rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.07]" />
      </div>

      {/* spotlight beam sweeping down from the signal */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 right-[6%] hidden h-[130%] w-72 rotate-[16deg] bg-gradient-to-b from-gold/[0.09] via-gold/[0.03] to-transparent blur-2xl [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)] lg:block"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-void via-void/60 to-transparent" />
      <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-90 [mask-image:linear-gradient(to_top,black_55%,transparent)] md:h-56" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-void to-transparent" />

      {/* ── content ────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-36 pb-40 sm:px-6">
        <motion.div {...rise(0)} className="mb-8 flex flex-wrap items-center gap-3">
          <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-gold/45 bg-gold/[0.09] py-1.5 pr-4 pl-3 shadow-[0_0_28px_-8px_rgba(217,164,65,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold-bright" aria-hidden />
            <span className="text-[12px] font-medium tracking-tight text-gold-bright">
              Incoming SDE Intern @{" "}
              <span className="font-semibold text-white">Media.net</span>
            </span>
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.24em] text-mute uppercase sm:inline">
            {profile.location}
          </span>
        </motion.div>

        <motion.h1 {...rise(0.08)} className="text-[clamp(3.2rem,10vw,7.5rem)] leading-[0.95] font-semibold tracking-tight">
          <span className="text-metal block">Varshith</span>
          <span className="text-gradient block">Software Engineer</span>
        </motion.h1>

        <motion.p
          {...rise(0.18)}
          className="mt-7 font-mono text-[11px] tracking-[0.22em] text-steel uppercase sm:text-xs"
        >
          {profile.tagline}
        </motion.p>

        <motion.p {...rise(0.26)} className="mt-5 max-w-xl text-lg leading-relaxed text-dim md:text-xl">
          {profile.intro} From agentic AI platforms in production to contest-grade
          algorithms — built carefully, shipped for real.
        </motion.p>

        <motion.div {...rise(0.34)} className="mt-9 flex flex-wrap items-center gap-3">
          <Magnetic>
            <Button href="#projects" ariaLabel="View projects">
              View projects
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Button>
          </Magnetic>
          <Magnetic strength={0.22}>
            <Button href={profile.github} external variant="outline" ariaLabel="GitHub profile">
              <GithubIcon className="h-4 w-4" aria-hidden />
              GitHub
            </Button>
          </Magnetic>
          <Magnetic strength={0.22}>
            <Button href="#contact" variant="outline">
              Contact me
            </Button>
          </Magnetic>
        </motion.div>

        {/* platform titles */}
        <motion.ul {...rise(0.44)} className="mt-10 flex flex-wrap items-center gap-2.5" aria-label="Competitive programming titles">
          <li>
            <a
              href="https://codeforces.com/profile/bvarshith_77"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-edge-2 bg-panel/70 px-3.5 py-1.5 font-mono text-[11px] text-dim backdrop-blur transition hover:border-gold/50 hover:text-fg"
            >
              Codeforces <span className="font-semibold text-gold">Expert · 1641</span>
              <ArrowUpRight className="h-3 w-3 text-mute" aria-hidden />
            </a>
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-edge-2 bg-panel/70 px-3.5 py-1.5 font-mono text-[11px] text-dim backdrop-blur">
            CodeChef
            <span className="inline-flex items-center gap-0.5 text-gold" aria-label="5-star rated">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-current" aria-hidden />
              ))}
            </span>
            <span className="font-semibold text-fg">5-Star</span>
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-edge-2 bg-panel/70 px-3.5 py-1.5 font-mono text-[11px] text-dim backdrop-blur">
            LeetCode <span className="font-semibold text-silver">Knight</span>
          </li>
        </motion.ul>

        {/* stats */}
        <motion.dl
          {...rise(0.54)}
          className={cn(
            "metal-surface mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 rounded-2xl border border-edge px-6 py-6 sm:grid-cols-4",
          )}
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-medium tracking-tight text-fg">{s.value}</dd>
              <dd className="mt-1 font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll cue — a single descending hairline */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-mute transition hover:text-gold md:flex"
      >
        <span className="font-mono text-[9px] tracking-[0.34em] uppercase">scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-edge-2">
          <motion.span
            animate={reduce ? {} : { y: [-16, 40] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 h-4 w-px bg-gold"
          />
        </span>
      </motion.a>
    </section>
  );
}
