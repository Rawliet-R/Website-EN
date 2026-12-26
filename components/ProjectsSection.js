import { PROJECTS } from "@/config/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="apps" className="border-b border-paper-line scroll-mt-16">
      <div className="container-edge section-pad">
        <div className="max-w-xl mb-10">
          <p className="eyebrow mb-3">Our Apps</p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
            All Rawliet learning apps
          </h2>
          <p className="mt-3 text-ink-soft">
            One ecosystem, many ways to learn. Pick what you need most.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.appId} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
