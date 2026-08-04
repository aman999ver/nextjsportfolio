import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <p className="label-tag mb-4">{'// projects.ts'}</p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Products built for real businesses, not tutorials.
        </h2>
        <p className="mt-4 max-w-xl text-text-secondary">
          Each one shipped as a complete system — architecture, backend, frontend,
          and deployment.
        </p>

        <div className="mt-16 space-y-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
