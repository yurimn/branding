import type { ReactNode } from "react";
import { timelineTitleClass } from "./cardStyles";
import { TimelineCard } from "./TimelineCard";

type AwardTimelineCardProps = {
  children?: ReactNode;
  organization: string;
  title: string;
};

export function AwardTimelineCard({
  children,
  organization,
  title,
}: AwardTimelineCardProps) {
  return (
    <TimelineCard className="gap-[8px] py-[16px]">
      <h3 className={timelineTitleClass}>{title}</h3>
      <p className="text-ink-soft leading-[1.65]">{organization}</p>
      {children}
    </TimelineCard>
  );
}
