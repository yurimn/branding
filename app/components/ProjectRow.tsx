"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { KeyboardEvent, MouseEvent } from "react";
import type { Project } from "../data/projects";

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  const router = useRouter();
  const logo =
    project.slug === "nemodemic"
      ? {
          src: "/nemodemic/green-mini.png",
          alt: "Nemodemic",
          width: 56,
          height: 56,
        }
      : null;
  const canOpenProject = Boolean(project.href);

  function openProject() {
    if (!project.href) return;
    router.push(project.href);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!canOpenProject) return;
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    openProject();
  }

  function stopReferenceClick(event: MouseEvent<HTMLAnchorElement>) {
    event.stopPropagation();
  }

  return (
    <article
      className={`project-row${canOpenProject ? " project-row--clickable" : ""}`}
      onClick={openProject}
      onKeyDown={handleKeyDown}
      role={canOpenProject ? "link" : undefined}
      tabIndex={canOpenProject ? 0 : undefined}
      aria-label={canOpenProject ? `Open ${project.name}` : undefined}
    >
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
        {project.referenceHref ? (
          <a
            className="project-row__reference"
            href={project.referenceHref}
            onClick={stopReferenceClick}
            target="_blank"
            rel="noreferrer"
          >
            View reference
          </a>
        ) : null}
      </div>
    </article>
  );
}
