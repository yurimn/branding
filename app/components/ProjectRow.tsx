"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { KeyboardEvent, MouseEvent } from "react";
import type { Project } from "../data/projects";
import { cn } from "../design-system/utils/cn";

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
      className={cn(
        "yds-glass-line grid grid-cols-[minmax(240px,0.5fr)_minmax(0,1fr)] gap-[48px] rounded-sm p-[32px] transition-[background-color,border-color,box-shadow,transform] duration-[160ms] ease-[var(--ease-yoonseul)] max-md:grid-cols-1 max-md:gap-[28px] max-xs:p-[24px]",
        canOpenProject &&
          "cursor-pointer hover:translate-y-[-3px] hover:border-sea-deep/35 hover:bg-sea-glass/25 hover:shadow-yoonseul-soft active:translate-y-px",
      )}
      onClick={openProject}
      onKeyDown={handleKeyDown}
      role={canOpenProject ? "link" : undefined}
      tabIndex={canOpenProject ? 0 : undefined}
      aria-label={canOpenProject ? `Open ${project.name}` : undefined}
    >
      <div>
        {logo ? (
          <div className="mb-[20px] grid h-[64px] w-[64px] place-items-center rounded-[18px] border border-sea-line/70 bg-surface/60">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-[52px] w-[52px] object-contain"
            />
          </div>
        ) : null}
        <p className="yds-eyebrow mb-[10px]">{project.eyebrow}</p>
        <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-[560] leading-[1.1] text-ink">
          {project.name}
        </h2>
      </div>
      <div className="grid gap-[24px]">
        <p className="leading-[1.65] text-ink-soft">{project.description}</p>
        <dl className="grid gap-[16px]">
          <div className="grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t border-sea-line/45 pt-[16px]">
            <dt className="font-mono text-[0.72rem] text-ink-muted">Role</dt>
            <dd className="m-0 text-ink">{project.role}</dd>
          </div>
          <div className="grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t border-sea-line/45 pt-[16px]">
            <dt className="font-mono text-[0.72rem] text-ink-muted">Status</dt>
            <dd className="m-0 text-ink">{project.status}</dd>
          </div>
          <div className="grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t border-sea-line/45 pt-[16px]">
            <dt className="font-mono text-[0.72rem] text-ink-muted">Focus</dt>
            <dd className="m-0 text-ink">{project.note}</dd>
          </div>
        </dl>
        {project.referenceHref ? (
          <a
            className="inline-flex w-fit text-[0.92rem] font-[560] text-sea-deep underline-offset-[3px] hover:text-ink"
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
