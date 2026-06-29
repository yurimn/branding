import Image from "next/image";
import Link from "next/link";
import type { Project } from "../data/projects";

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  const isInternalLink = project.href?.startsWith("/");
  const actionLabel = isInternalLink ? "Open project" : "View reference";
  const logo =
    project.slug === "nemodemic"
      ? {
          src: "/nemodemic/green-mini.png",
          alt: "Nemodemic",
          width: 56,
          height: 56,
        }
      : null;

  return (
    <article className="project-row">
      <div>
        {logo ? (
          <div className="project-row__logo">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
            />
          </div>
        ) : null}
        <p className="project-row__eyebrow">{project.eyebrow}</p>
        <h2>{project.name}</h2>
      </div>
      <div className="project-row__body">
        <p>{project.description}</p>
        <dl>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>{project.note}</dd>
          </div>
        </dl>
        {project.href && isInternalLink ? (
          <Link className="project-row__action" href={project.href}>
            {actionLabel}
          </Link>
        ) : null}
        {project.href && !isInternalLink ? (
          <a
            className="project-row__action"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            {actionLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}
