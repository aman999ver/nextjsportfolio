import { techStack } from "@/lib/data";

export default function TechStack() {
  const doubled = [...techStack, ...techStack];

  return (
    <section id="stack" className="border-t border-line py-16">
      <div className="container-page mb-8 flex items-center justify-between">
        <p className="label-tag">{'// stack.config'}</p>
        <p className="hidden text-sm text-text-secondary sm:block">
          The tools I reach for on a production build
        </p>
      </div>

      <div className="relative overflow-hidden border-y border-line py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg-light to-transparent dark:from-bg" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg-light to-transparent dark:from-bg" />
        <div className="flex w-max animate-marquee gap-12">
          {doubled.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-medium text-text-secondary/70 sm:text-3xl"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
