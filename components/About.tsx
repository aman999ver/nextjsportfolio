"use client";

import Image from "next/image";
import { site } from "@/lib/data";
import profilePhoto from "@/app/assets/my photo/photo.png";

const principles = [
  { term: "Scalability", detail: "Built to support thousands, not just a demo." },
  { term: "Security", detail: "Auth, RBAC, and validation from day one." },
  { term: "Maintainability", detail: "Modular architecture a team can pick up." },
  { term: "Experience", detail: "Clean UI that respects the person using it." },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="card-surface relative aspect-[4/5] max-w-sm overflow-hidden">
              <Image
                src={profilePhoto}
                alt={`${site.name} portrait`}
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                quality={80}
                className="object-cover object-center"
              />
            </div>

            <div>
              <p className="label-tag mb-4">{'// about.md'}</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Instead of &ldquo;how do I build this,&rdquo; I ask &ldquo;how can this grow.&rdquo;
              </h2>
            </div>
          </div>

          <div className="space-y-6 text-text-secondary">
            <p>
              I&apos;m not limited to frontend or backend — I design systems, build APIs,
              manage databases, deploy servers, and solve real business problems. My goal
              is to become a software architect and build SaaS products used by
              thousands of businesses, not small demo projects.
            </p>
            <p>
              I combine software engineering, UI/UX design, cloud deployment, and AI
              integration into complete software ecosystems. That means understanding
              how systems work internally — not just reaching for a library.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-2">
              {principles.map((p) => (
                <div key={p.term}>
                  <dt className="font-display text-base font-semibold text-text-primary">
                    {p.term}
                  </dt>
                  <dd className="mt-1 text-sm text-text-secondary">{p.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
