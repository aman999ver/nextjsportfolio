"use client";

import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <p className="label-tag mb-4">{'// experience.log'}</p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Where the work has actually happened.
        </h2>

        <div className="mt-16 space-y-0">
          {experience.map((item) => (
            <div
              key={item.role}
              className="grid grid-cols-1 gap-6 border-t border-line py-10 sm:grid-cols-[140px_1fr] sm:gap-10"
            >
              <div>
                <span className="font-mono text-sm text-accent-blue">{item.period}</span>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-xl font-semibold">{item.role}</h3>
                  <span className="text-sm text-text-secondary">— {item.org}</span>
                </div>
                <p className="mt-3 max-w-2xl text-text-secondary">{item.description}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
