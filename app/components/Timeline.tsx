import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../utils/cn";

type TimelineProps = {
  children: ReactNode;
  className?: string;
  showLine?: boolean;
};

type TimelineItemProps = {
  children: ReactNode;
  date: string;
};

type TimelineCardProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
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

export function TimelineItem({ children, date }: TimelineItemProps) {
  return (
    <div className="max-xs:grid-cols-[14px_minmax(0,1fr)] max-xs:gap-[16px] relative grid grid-cols-[128px_60px_minmax(0,1fr)] items-start gap-[16px] max-md:grid-cols-[82px_36px_minmax(0,1fr)] max-md:gap-[12px]">
      <div className="text-sea-deep/65 max-xs:col-start-2 max-xs:row-start-1 max-xs:p-0 max-xs:text-left pt-[8px] text-right font-mono text-[0.76rem] leading-[1.4] font-[620] max-md:text-[0.68rem]">
        <time>{date}</time>
      </div>
      <div
        className="rounded-pill border-canvas bg-sea-deep max-xs:col-start-1 max-xs:row-span-2 max-xs:row-start-1 max-xs:mt-[5px] max-xs:h-[11px] max-xs:w-[11px] relative z-[1] mx-auto mt-[12px] h-[9px] w-[9px] border-2 shadow-[0_0_0_1px_rgba(23,76,82,0.18),0_0_0_7px_rgba(220,237,234,0.5)]"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

export function TimelineCard({
  children,
  className,
  ...props
}: TimelineCardProps) {
  return (
    <div
      {...props}
      className={cn(
        "border-sea-line/35 hover:border-sea-deep/30 max-xs:col-start-2 max-xs:py-[16px] max-xs:pl-[20px] grid gap-[16px] rounded-sm border-l bg-[linear-gradient(90deg,rgba(220,237,234,0.22),rgba(248,250,249,0))] py-[24px] pl-[24px] transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-x-[3px] hover:bg-[linear-gradient(90deg,rgba(220,237,234,0.34),rgba(248,250,249,0))]",
        className,
      )}
    >
      {children}
    </div>
  );
}
