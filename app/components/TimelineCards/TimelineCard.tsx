import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../../utils/cn";

type TimelineCardProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
  interactive?: boolean;
};

export function TimelineCard({
  children,
  className,
  interactive = false,
  ...props
}: TimelineCardProps) {
  return (
    <div
      {...props}
      data-interactive={interactive || undefined}
      className={cn(
        "yds-pixel-card grid gap-[16px] py-[24px] pl-[24px]",
        "border-sea-line/50",
        "transition-[background-color,border-color] duration-200 ease-[var(--ease-yoonseul)]",
        "max-xs:col-start-2 max-xs:py-[16px] max-xs:pl-[20px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
