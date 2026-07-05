import type { ReactNode } from "react";
import { cn } from "../design-system/utils/cn";

type TimelineProps = {
  children: ReactNode;
  className?: string;
};

type TimelineItemProps = {
  children: ReactNode;
  date: string;
};

type TimelineCardProps = {
  children: ReactNode;
  className?: string;
};

export function Timeline({ children, className }: TimelineProps) {
  return (
    <div
      className={cn(
        "relative grid [--timeline-axis:174px] gap-[28px] before:absolute before:bottom-[14px] before:left-[var(--timeline-axis)] before:top-[14px] before:w-px before:bg-[linear-gradient(180deg,rgba(23,76,82,0),rgba(23,76,82,0.18)_12%,rgba(23,76,82,0.14)_88%,rgba(23,76,82,0))] before:content-[''] max-md:[--timeline-axis:112px] max-xs:[--timeline-axis:7px] max-xs:gap-[20px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TimelineItem({ children, date }: TimelineItemProps) {
  return (
    <article className="relative grid grid-cols-[128px_60px_minmax(0,1fr)] items-start gap-[16px] max-md:grid-cols-[82px_36px_minmax(0,1fr)] max-md:gap-[12px] max-xs:grid-cols-[14px_minmax(0,1fr)] max-xs:gap-[16px]">
      <div className="pt-[8px] text-right font-mono text-[0.76rem] font-[620] leading-[1.4] text-sea-deep/65 max-md:text-[0.68rem] max-xs:col-start-2 max-xs:row-start-1 max-xs:p-0 max-xs:text-left">
        <time>{date}</time>
      </div>
      <div
        className="relative z-[1] mx-auto mt-[12px] h-[9px] w-[9px] rounded-pill border-2 border-canvas bg-sea-deep shadow-[0_0_0_1px_rgba(23,76,82,0.18),0_0_0_7px_rgba(220,237,234,0.5)] max-xs:col-start-1 max-xs:row-span-2 max-xs:row-start-1 max-xs:mt-[5px] max-xs:h-[11px] max-xs:w-[11px]"
        aria-hidden="true"
      />
      {children}
    </article>
  );
}

export function TimelineCard({ children, className }: TimelineCardProps) {
  return (
    <div
      className={cn(
        "grid gap-[16px] rounded-sm border-l border-sea-line/35 bg-[linear-gradient(90deg,rgba(220,237,234,0.22),rgba(248,250,249,0))] py-[24px] pl-[24px] transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-x-[3px] hover:border-sea-deep/30 hover:bg-[linear-gradient(90deg,rgba(220,237,234,0.34),rgba(248,250,249,0))] max-xs:col-start-2 max-xs:py-[16px] max-xs:pl-[20px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
