"use client";

import Image from "next/image";
import { site } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <div className="card-surface relative overflow-hidden px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />

          <div className="relative mx-auto mb-6 h-24 w-24 overflow-hidden rounded-full border border-line bg-bg-raised shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
            <Image
              src={site.photo}
              alt={`${site.name} portrait`}
              fill
              sizes="96px"
              quality={80}
              className="object-cover object-center"
            />
          </div>

          <p className="label-tag relative mb-4">
            {'// contact.open()'}
          </p>
          <h2 className="relative mx-auto max-w-xl text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Have a product to build? Let&apos;s architect it properly.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-text-secondary">
            Whether it&apos;s a SaaS platform, an ERP, or an AI-powered product —
            I&apos;m open to new projects and collaborations.
          </p>

          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="rounded-pill bg-accent-blue px-7 py-3.5 font-medium text-white transition-colors hover:bg-accent-violet"
            >
              {site.email}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill border border-line px-7 py-3.5 font-medium transition-colors hover:border-accent-blue"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill border border-line px-7 py-3.5 font-medium transition-colors hover:border-accent-blue"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
