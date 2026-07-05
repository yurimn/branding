import { ProjectCard } from "../components/TimelineCards";
import { projects } from "../data/projects";

export const metadata = {
  title: "Work / Yurim Lee",
  description: "Selected shipped products and interactive work by Yurim Lee.",
};

export default function ProjectsPage() {
  return (
    <main className="text-ink min-h-svh bg-[linear-gradient(180deg,rgba(220,237,234,0.42),transparent_320px),var(--color-canvas)]">
      <section className="yds-page-width max-xs:py-[76px] py-[120px] pb-[72px]">
        <p className="yds-eyebrow">Selected Work</p>
        <h1 className="text-ink mt-[18px] max-w-[820px] text-[clamp(2.1rem,4.3vw,3.5rem)] leading-none font-[580]">
          Small products shaped around play, clarity, and care.
        </h1>
        <p className="text-ink-soft mt-[24px] max-w-[640px] text-[clamp(1rem,1.55vw,1.18rem)] leading-[1.65]">
          A compact record of things I have designed, built, shipped, and kept
          improving after release.
        </p>
      </section>

      <section
        className="yds-page-width grid gap-[24px] pb-[128px]"
        aria-label="Projects"
      >
        {projects.map((project) => (
          <ProjectCard project={project} key={project.slug} />
        ))}
      </section>
    </main>
  );
}
