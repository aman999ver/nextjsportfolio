"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <article
        className="group card-surface grid grid-cols-1 overflow-hidden lg:grid-cols-2"
      >
        <div
          className={`flex flex-col justify-center p-8 sm:p-10 ${reversed ? "lg:order-2" : ""}`}
        >
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono text-accent-blue">{project.category}</span>
            <span className="h-1 w-1 rounded-full bg-text-secondary/40" />
            <span className="font-mono text-text-secondary">{project.year}</span>
            <span
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                project.status === "Completed"
                  ? "bg-accent-blue/10 text-accent-blue"
                  : "bg-amber-500/10 text-amber-400"
              }`}
            >
              {project.status}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{project.name}</h3>
          <p className="mt-4 text-text-secondary">{project.summary}</p>

          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((stackItem) => (
              <span
                key={stackItem}
                className="rounded-pill border border-line px-3 py-1 font-mono text-xs text-text-secondary"
              >
                {stackItem}
              </span>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-wide text-text-secondary">
            Role — {project.role}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-pill bg-accent-blue px-5 py-3 font-mono text-xs font-medium text-white transition-colors hover:bg-accent-violet"
            >
              Learn More
            </button>
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border border-line px-5 py-3 font-mono text-xs font-medium transition-colors hover:border-accent-blue"
              >
                GitHub
              </a>
            ) : null}
            {project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border border-line px-5 py-3 font-mono text-xs font-medium transition-colors hover:border-accent-blue"
              >
                Live Demo
              </a>
            ) : null}
          </div>
        </div>

        <div
          className={`relative flex min-h-[320px] items-center justify-center overflow-hidden bg-bg-raised p-10 transition-transform duration-300 group-hover:scale-[1.01] ${
            reversed ? "lg:order-1" : ""
          }`}
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute inset-6 rounded-[1.5rem] border border-white/5 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
          <div className="relative mx-auto aspect-square w-full max-w-md rounded-[1.5rem] border border-line/70 bg-bg-surface/40 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.18)]">
            <Image
              src={project.logo}
              alt={`${project.name} logo`}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              quality={80}
              className="object-contain p-10 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </article>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-6 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="card-surface relative max-h-[90vh] w-full max-w-4xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="relative min-h-64 bg-bg-raised p-8">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="relative mx-auto aspect-square w-full max-w-[420px] rounded-[1.5rem] border border-line/70 bg-bg-surface/50 p-8">
                  <Image
                    src={project.logo}
                    alt={`${project.name} logo`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    quality={80}
                    className="object-contain p-10"
                  />
                </div>
              </div>

              <div className="overflow-y-auto p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-mono text-accent-blue">{project.category}</span>
                  <span className="h-1 w-1 rounded-full bg-text-secondary/40" />
                  <span className="font-mono text-text-secondary">{project.year}</span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      project.status === "Completed"
                        ? "bg-accent-blue/10 text-accent-blue"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-3xl font-semibold">{project.name}</h3>
                    <p className="mt-3 text-text-secondary">{project.description}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-line px-4 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-blue hover:text-text-primary"
                  >
                    Close
                  </button>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
                      Features
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
                      Stack
                    </h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((stackItem) => (
                        <span
                          key={stackItem}
                          className="rounded-pill border border-line px-3 py-1 font-mono text-xs text-text-secondary"
                        >
                          {stackItem}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 font-mono text-xs uppercase tracking-wide text-text-secondary">
                      Role — {project.role}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-pill bg-accent-blue px-5 py-3 font-mono text-xs font-medium text-white transition-colors hover:bg-accent-violet"
                        >
                          GitHub
                        </a>
                      ) : null}
                      {project.liveDemo ? (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-pill border border-line px-5 py-3 font-mono text-xs font-medium transition-colors hover:border-accent-blue"
                        >
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
