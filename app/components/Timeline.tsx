import type { ReactNode } from "react";
import { cn } from "../utils/cn";

type TimelineProps = {
  children: ReactNode;
  className?: string;
  showLine?: boolean;
};

type TimelineItemProps = {
  children: ReactNode;
  date?: string;
  showMarker?: boolean;
};

export function Timeline({
  children,
  className,
  showLine = true,
}: TimelineProps) {
  return (
    <div
      data-timeline
      className={cn(
        "max-xs:[--timeline-axis:7px] max-xs:gap-[20px] relative grid gap-[28px] [--timeline-axis:174px] before:absolute before:top-[14px] before:bottom-[14px] before:left-[var(--timeline-axis)] before:w-px before:bg-[linear-gradient(180deg,rgba(23,76,82,0),rgba(23,76,82,0.18)_12%,rgba(23,76,82,0.14)_88%,rgba(23,76,82,0))] before:content-[''] max-md:[--timeline-axis:112px]",
        !showLine && "before:hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TimelineItem({
  children,
  date,
  showMarker = true,
}: TimelineItemProps) {
  return (
    <div className="yds-timeline-item max-xs:grid-cols-[14px_minmax(0,1fr)] max-xs:gap-[16px] relative grid grid-cols-[128px_60px_minmax(0,1fr)] items-start gap-[16px] max-md:grid-cols-[82px_36px_minmax(0,1fr)] max-md:gap-[12px]">
      <div className="text-sea-deep/65 max-xs:col-start-2 max-xs:row-start-1 max-xs:p-0 max-xs:text-left pt-[8px] text-right font-mono text-[0.875rem] leading-[1.4] font-[620] max-md:text-[0.875rem]">
        {date ? <time>{date}</time> : null}
      </div>
      <div
        data-timeline-marker
        className={cn(
          "max-xs:col-start-1 max-xs:row-span-2 max-xs:row-start-1 max-xs:mt-0 relative z-[1] mt-[8px] h-[20px] w-[20px] justify-self-center",
          !showMarker && "invisible",
        )}
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          shapeRendering="crispEdges"
        >
          <path
            fill="var(--color-sea-deep)"
            d="M6 0h8v2h4v4h2v8h-2v4h-4v2H6v-2H2v-4H0V6h2V2h4z"
          />
          <path
            fill="var(--timeline-marker-wash)"
            d="M6 2h8v2h2v2h2v8h-2v2h-2v2H6v-2H4v-2H2V6h2V4h2z"
          />
          <path
            fill="var(--timeline-marker-core)"
            d="M8 6h4v2h2v4h-2v2H8v-2H6V8h2z"
          />
          <path fill="var(--color-surface)" d="M6 4h4v2H6zM4 6h2v4H4z" />
        </svg>
      </div>
      {children}
    </div>
  );
}
