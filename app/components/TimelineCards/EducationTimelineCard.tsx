import type { ReactNode } from "react";
import Image from "next/image";
import { timelineTitleClass } from "./cardStyles";
import { TimelineCard } from "./TimelineCard";

type EducationTimelineCardProps = {
  children?: ReactNode;
  program: string;
  school: string;
  logo?: { src: string; width: number; height: number };
};

export function EducationTimelineCard({
  children,
  program,
  school,
  logo,
}: EducationTimelineCardProps) {
  return (
    <TimelineCard className="gap-[8px] py-[16px]">
      {logo ? (
        <div className="border-sea-line/70 mb-[16px] flex h-[64px] w-[64px] items-center justify-center overflow-hidden rounded-[18px] border bg-white">
          <Image
            src={logo.src}
            alt={`${school} 로고`}
            width={logo.width}
            height={logo.height}
            className="h-full w-full object-contain p-[4px]"
          />
        </div>
      ) : null}
      <h3 className={timelineTitleClass}>{school}</h3>
      <p className="text-ink-soft leading-[1.65]">{program}</p>
      {children}
    </TimelineCard>
  );
}
