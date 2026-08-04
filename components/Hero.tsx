"use client";

import Image from "next/image";
import { site, stats } from "@/lib/data";

const nodes = [
  { id: "ui", label: "UI Layer", x: 60, y: 40 },
  { id: "api", label: "API Layer", x: 220, y: 40 },
  { id: "auth", label: "Auth / RBAC", x: 220, y: 130 },
  { id: "db", label: "PostgreSQL", x: 60, y: 220 },
  { id: "cache", label: "Redis", x: 220, y: 220 },
  { id: "ai", label: "AI Services", x: 380, y: 130 },
];

const edges: [string, string][] = [
  ["ui", "api"],
  ["api", "auth"],
  ["api", "ai"],
  ["auth", "db"],
  ["auth", "cache"],
  ["api", "db"],
];

function nodeById(id: string) {
  return nodes.find((n) => n.id === id)!;
}

function SystemMap() {
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" role="img" aria-label="Diagram of a typical system Aman architects: UI, API, Auth, Database, Cache, and AI services connected together">
      {edges.map(([from, to]) => {
        const a = nodeById(from);
        const b = nodeById(to);
        return (
          <line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="currentColor"
            strokeOpacity={0.25}
            strokeWidth={1.2}
          />
        );
      })}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r={5}
            className="fill-accent-blue"
          />
          <circle cx={n.x} cy={n.y} r={11} className="fill-none stroke-accent-blue/30 animate-pulse-node" strokeWidth={1} />
          <text
            x={n.x}
            y={n.y - 18}
            textAnchor="middle"
            className="fill-current font-mono text-[10px] uppercase tracking-wider opacity-60"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-radial-glow" />

      <div className="container-page relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="label-tag mb-6">
            {`// ${site.location} · ${site.status}`}
          </p>

          <h1 className="text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4rem]">
            I design software
            <br />
            <span className="text-accent-blue">ecosystems</span>, not
            <br />
            just apps.
          </h1>

          <p className="mt-8 max-w-lg text-lg text-text-secondary">
            I&apos;m Aman Verma, a Full Stack Developer and Software Engineer in Nepal who
            takes products from idea to deployment. I build multi-tenant SaaS platforms,
            enterprise ERPs, and AI-integrated tools designed to hold up under real
            business load.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-pill bg-accent-blue px-7 py-3.5 font-medium text-white transition-colors hover:bg-accent-violet"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-pill border border-line px-7 py-3.5 font-medium text-text-primary transition-colors hover:border-accent-blue"
            >
              Get in touch
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-semibold sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs text-text-secondary">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-6">
          <div className="card-surface relative overflow-hidden p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-line/60 bg-bg-raised">
              <Image
                src={site.photo}
                alt={`${site.name} profile photo`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                quality={80}
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="card-surface relative aspect-[440/320] p-6 text-text-secondary">
            <p className="label-tag mb-2">system.map</p>
            <SystemMap />
          </div>
        </div>
      </div>
    </section>
  );
}
