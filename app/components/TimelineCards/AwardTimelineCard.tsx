import type { ReactNode } from "react";
import { timelineTitleClass } from "./cardStyles";
import { TimelineCard } from "./TimelineCard";

type AwardTimelineCardProps = {
  children?: ReactNode;
  organization: string;
  title: string;
  paperHref?: string;
};

export function AwardTimelineCard({
  children,
  organization,
  title,
  paperHref,
}: AwardTimelineCardProps) {
  return (
    <TimelineCard className="gap-[8px] py-[16px]">
      <h3 className={timelineTitleClass}>{title}</h3>
      <p className="text-ink-soft leading-[1.65]">{organization}</p>
      {children}
      {paperHref ? (
        <a
          href={paperHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="논문 보기 (PDF, 새 탭)"
          className="text-sea-deep hover:text-ink inline-flex min-h-[44px] w-fit items-center gap-[8px] text-[0.875rem] underline underline-offset-4"
        >
          논문 보기 · PDF
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </TimelineCard>
  );
}
