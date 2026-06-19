import { ProjectRow } from "../components/ProjectRow";
import { SiteNav } from "../components/SiteNav";
import { projects } from "../data/projects";

export const metadata = {
  title: "Work / Yurim Lee",
  description: "Projects, side quests, and public work by Yurim Lee.",
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <SiteNav current="projects" staticPosition />

      <section className="projects-hero">
        <p className="eyebrow">Work</p>
        <h1>Things made, shipped, and still becoming clearer.</h1>
        <p>
          This page is intentionally simple for now. The project component can
          change later after the overall site direction settles.
        </p>
      </section>

      <section className="project-list" aria-label="Projects">
        {projects.map((project) => (
          <ProjectRow project={project} key={project.slug} />
        ))}
      </section>
    </main>
  );
}
