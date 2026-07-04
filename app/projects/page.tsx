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
    <main className="min-h-svh bg-[linear-gradient(180deg,rgba(220,237,234,0.42),transparent_320px),var(--color-canvas)] text-ink">
      <SiteNav current="projects" staticPosition />

      <section className="yds-page-width py-[120px] pb-[72px] max-xs:py-[76px]">
        <p className="yds-eyebrow">Selected Work</p>
        <h1 className="mt-[18px] max-w-[820px] text-[clamp(2.1rem,4.3vw,3.5rem)] font-[580] leading-none text-ink">
          Small products shaped around play, clarity, and care.
        </h1>
        <p className="mt-[24px] max-w-[640px] text-[clamp(1rem,1.55vw,1.18rem)] leading-[1.65] text-ink-soft">
          A compact record of things I have designed, built, shipped, and kept
          improving after release.
        </p>
      </section>

      <section
        className="yds-page-width grid gap-[24px] pb-[128px]"
        aria-label="Projects"
      >
        {projects.map((project) => (
          <ProjectRow project={project} key={project.slug} />
        ))}
      </section>
    </main>
  );
}
