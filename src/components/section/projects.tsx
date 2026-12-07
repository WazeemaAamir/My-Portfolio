import { projectsData, type Project } from "@/data/projects";
import Mockup from "./mockup";
import Reveal from "./reveal";
import { SectionHeader } from "./sections";

const disciplineLabel: Record<Project["category"], string> = {
  web: "Web Development",
  design: "Graphic Design",
};

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex h-full flex-col">
      <Mockup image={p.image} alt={p.title} label={p.title} />

      <p className="mt-6 text-[11px] uppercase tracking-[0.25em] text-gold">{disciplineLabel[p.category]}</p>
      <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
      <p className="mt-4 flex-1 leading-relaxed text-ink/70">{p.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {p.techStack.map((tech) => (
          <span key={tech} className="rounded-full bg-ink/5 px-3 py-1 text-xs text-ink/70">
            {tech}
          </span>
        ))}
      </div>

      {(p.demoUrl || p.githubUrl) && (
        <div className="mt-6 flex gap-6 text-sm">
          {p.demoUrl && (
            <a
              href={p.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition hover:text-gold"
            >
              Live preview ↗
            </a>
          )}
          {p.githubUrl && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition hover:text-gold"
            >
              Source code ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
      <SectionHeader eyebrow="Featured Projects" title="Selected brand and web work." />

      <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projectsData.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.1}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}