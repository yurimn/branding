"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../data/projects";
import { cn } from "../../utils/cn";
import { TimelineCard } from "../Timeline";

type ProjectCardProps = {
  project: Project;
  titleAs?: "h2" | "h3";
};

export function ProjectCard({ project, titleAs = "h2" }: ProjectCardProps) {
  const canOpenProject = Boolean(project.href);
  const Heading = titleAs;

  return (
    <TimelineCard
      className={cn(
        "relative",
        canOpenProject &&
          "hover:shadow-yoonseul-soft cursor-pointer active:translate-y-px",
      )}
    >
      {project.href ? (
        <Link
          aria-label={`Open ${project.name}`}
          className="absolute inset-0 z-0 rounded-sm no-underline"
          href={project.href}
        />
      ) : null}
      {project.logo ? (
        <div className="border-sea-line/70 bg-surface/60 relative z-[1] mb-[20px] grid h-[64px] w-[64px] place-items-center rounded-[18px] border">
          <Image
            src={project.logo.src}
            alt={project.logo.alt}
            width={project.logo.width}
            height={project.logo.height}
            className="h-[52px] w-[52px] object-contain"
          />
        </div>
      ) : null}
      <p className="yds-eyebrow relative z-[1] mb-[10px]">{project.eyebrow}</p>
      <Heading className="text-ink relative z-[1] text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] font-[560]">
        {project.name}
      </Heading>

      <div className="relative z-[1] grid gap-[24px]">
        <p className="text-ink-soft leading-[1.65]">{project.description}</p>
        <dl className="grid gap-[16px]">
          <div className="border-sea-line/45 grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t pt-[16px]">
            <dt className="text-ink-muted font-mono text-[0.72rem]">Role</dt>
            <dd className="text-ink m-0">{project.role}</dd>
          </div>
          <div className="border-sea-line/45 grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t pt-[16px]">
            <dt className="text-ink-muted font-mono text-[0.72rem]">Status</dt>
            <dd className="text-ink m-0">{project.status}</dd>
          </div>
          <div className="border-sea-line/45 grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t pt-[16px]">
            <dt className="text-ink-muted font-mono text-[0.72rem]">Focus</dt>
            <dd className="text-ink m-0">{project.note}</dd>
          </div>
        </dl>
        {project.referenceHref ? (
          <a
            className="text-sea-deep hover:text-ink relative z-[2] inline-flex w-fit text-[0.92rem] font-[560] underline-offset-[3px]"
            href={project.referenceHref}
            target="_blank"
            rel="noreferrer"
          >
            View reference
          </a>
        ) : null}
      </div>
    </TimelineCard>
  );
}
