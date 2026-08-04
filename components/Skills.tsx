"use client";

import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <p className="label-tag mb-4">
          {'// skills.json'}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Four disciplines, one product mindset.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <div
              key={group.id}
              className="card-surface flex flex-col p-6"
            >
              <span className="font-mono text-xs text-accent-blue">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{group.title}</h3>
              <p className="mt-1 text-sm text-text-secondary">{group.blurb}</p>
              <ul className="mt-6 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                    {item}
                  </li>
                ))}
              </ul>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
