"use client";

import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <p className="label-tag mb-4">{'// services.list'}</p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          What I can build for you.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="card-surface rounded-none border-none p-8 transition-colors hover:bg-bg-raised"
            >
              <span className="font-mono text-xs text-accent-blue">0{i + 1}</span>
              <h3 className="mt-4 font-display text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
