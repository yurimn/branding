import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../data/projects";
import { cn } from "../../utils/cn";
import { timelineTitleClass } from "./cardStyles";
import { TimelineCard } from "./TimelineCard";

type ProjectCardProps = {
  project: Project;
  titleAs?: "h2" | "h3";
};

export function ProjectCard({ project, titleAs = "h2" }: ProjectCardProps) {
  const Heading = titleAs;
  const details = project.featured
    ? [
        { label: "Role", value: project.role },
        ...(project.stack ? [{ label: "Stack", value: project.stack }] : []),
        { label: "Status", value: project.status },
        { label: "Focus", value: project.note },
      ]
    : [
        { label: "Role", value: project.role },
        { label: "Stack", value: project.stack ?? project.note },
      ];
  const links = [
    { label: project.referenceLabel ?? "GitHub", href: project.referenceHref },
    { label: "Google Play", href: project.storeHref },
  ];

  return (
    <TimelineCard
      interactive={Boolean(project.href)}
      className={cn(
        "relative",
        project.href && "max-xs:pr-[20px] cursor-pointer pr-[24px]",
      )}
    >
      {project.href ? (
        <Link
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 z-[1] rounded-sm no-underline"
          href={project.href}
        />
      ) : null}
      {project.href ? (
        <Link
          href={project.href}
          aria-label={`View ${project.name} project`}
          className="yds-project-cta text-sea-deep max-xs:top-[16px] max-xs:right-[20px] absolute top-[24px] right-[24px] z-[3] inline-flex min-h-[44px] items-center gap-[10px] font-mono text-[0.875rem] no-underline"
        >
          View project
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            shapeRendering="crispEdges"
          >
            <path d="M4 2h10v10h-2V6h-2V4H4zM8 6h2v2H8zM6 8h2v2H6zM4 10h2v2H4zM2 12h2v2H2z" />
          </svg>
        </Link>
      ) : null}
      {project.logo ? (
        <div className="border-sea-line/70 bg-surface/60 pointer-events-none relative z-[2] mb-[20px] h-[64px] w-[64px] overflow-hidden rounded-[18px] border">
          <Image
            src={project.logo.src}
            alt={project.logo.alt}
            width={project.logo.width}
            height={project.logo.height}
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className="pointer-events-none relative z-[2] grid gap-[8px]">
        <p className="yds-eyebrow">{project.eyebrow}</p>
        <Heading className={cn(timelineTitleClass, "font-sans")}>
          {project.name}
        </Heading>
      </div>
      <div className="pointer-events-none relative z-[2] grid gap-[24px]">
        <p className="text-ink-soft leading-[1.65]">{project.description}</p>
        {project.preview ? (
          <Image
            src={project.preview.src}
            alt={project.preview.alt}
            width={project.preview.width}
            height={project.preview.height}
            sizes="(max-width: 860px) 80vw, 480px"
            className="bg-sun-soft/35 border-sea-line/40 h-auto w-full rounded-sm border"
          />
        ) : null}
        <dl className="grid gap-[16px]">
          {details.map((detail) => (
            <div
              className="border-sea-line/45 grid grid-cols-[86px_minmax(0,1fr)] gap-[18px] border-t pt-[16px]"
              key={detail.label}
            >
              <dt className="text-ink-muted font-mono text-[0.875rem]">
                {detail.label}
              </dt>
              <dd className="text-ink m-0">{detail.value}</dd>
            </div>
          ))}
        </dl>
        {links.some((link) => link.href) ? (
          <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px]">
            {links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sea-deep hover:text-ink pointer-events-auto relative z-[3] inline-flex min-h-[44px] w-fit items-center gap-[8px] text-[0.875rem] underline underline-offset-4"
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null,
            )}
          </div>
        ) : null}
      </div>
    </TimelineCard>
  );
}
