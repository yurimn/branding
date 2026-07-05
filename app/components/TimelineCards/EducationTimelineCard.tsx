import type { ReactNode } from "react";
import { timelineTitleClass } from "./cardStyles";
import { TimelineCard } from "./TimelineCard";

type EducationTimelineCardProps = {
  children?: ReactNode;
  program: string;
  school: string;
};

export function EducationTimelineCard({
  children,
  program,
  school,
}: EducationTimelineCardProps) {
  return (
    <TimelineCard className="gap-[8px] py-[16px]">
      <h3 className={timelineTitleClass}>{school}</h3>
      <p className="text-ink-soft leading-[1.65]">{program}</p>
      {children}
    </TimelineCard>
  );
}
