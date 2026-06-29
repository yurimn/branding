import { ProjectRow } from "../components/ProjectRow";
import { SiteNav } from "../components/SiteNav";
import { projects } from "../data/projects";

export const metadata = {
  title: "Work / Yurim Lee",
  description:
    "Selected shipped products and interactive work by Yurim Lee.",
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <SiteNav current="projects" staticPosition />

      <section className="projects-hero">
        <p className="eyebrow">Selected Work</p>
        <h1>Small products shaped around play, clarity, and care.</h1>
        <p>
          A compact record of things I have designed, built, shipped, and kept
          improving after release.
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
