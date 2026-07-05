import type { ReactNode } from "react";
import { roleClass, timelineTitleClass } from "./cardStyles";
import { TimelineCard } from "./TimelineCard";

type ExperienceTimelineCardProps = {
  children?: ReactNode;
  company: string;
  role: string;
  summary: string;
};

export function ExperienceTimelineCard({
  children,
  company,
  role,
  summary,
}: ExperienceTimelineCardProps) {
  return (
    <TimelineCard>
      <div className="grid gap-[8px]">
        <p className={roleClass}>{role}</p>
        <h3 className={timelineTitleClass}>{company}</h3>
      </div>
      <p className="text-ink-soft max-w-[820px] leading-[1.65]">{summary}</p>
      {children}
    </TimelineCard>
  );
}
