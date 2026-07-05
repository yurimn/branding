import type { ReactNode } from "react";
import { TimelineCard } from "./Timeline";

const timelineTitleClass =
  "text-[clamp(1.14rem,1.55vw,1.45rem)] font-[650] leading-[1.2] text-ink";
const roleClass =
  "mb-[8px] font-mono text-[0.78rem] font-[560] text-sea-deep";

type EducationTimelineCardProps = {
  children?: ReactNode;
  program: string;
  school: string;
};

type ExperienceTimelineCardProps = {
  children?: ReactNode;
  company: string;
  role: string;
  summary: string;
};

type AwardTimelineCardProps = {
  children?: ReactNode;
  organization: string;
  title: string;
};

export function EducationTimelineCard({
  children,
  program,
  school,
}: EducationTimelineCardProps) {
  return (
    <TimelineCard className="gap-[8px] py-[16px]">
      <h3 className={timelineTitleClass}>{school}</h3>
      <p className="leading-[1.65] text-ink-soft">{program}</p>
      {children}
    </TimelineCard>
  );
}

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
      <p className="max-w-[820px] leading-[1.65] text-ink-soft">{summary}</p>
      {children}
    </TimelineCard>
  );
}

export function AwardTimelineCard({
  children,
  organization,
  title,
}: AwardTimelineCardProps) {
  return (
    <TimelineCard className="gap-[8px] py-[16px]">
      <h3 className={timelineTitleClass}>{title}</h3>
      <p className="leading-[1.65] text-ink-soft">{organization}</p>
      {children}
    </TimelineCard>
  );
}

export { roleClass, timelineTitleClass };
