import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../../utils/cn";

type TimelineCardProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
};

export function TimelineCard({
  children,
  className,
  ...props
}: TimelineCardProps) {
  return (
    <div
      {...props}
      className={cn(
        "grid gap-[16px] rounded-sm border-l py-[24px] pl-[24px]",
        "border-sea-line/35 bg-[linear-gradient(90deg,rgba(220,237,234,0.22),rgba(248,250,249,0))]",
        "transition-all duration-[160ms] ease-[var(--ease-yoonseul)]",
        "hover:bg-[linear-gradient(90deg,rgba(220,237,234,0.34),rgba(248,250,249,0))]",
        "max-xs:col-start-2 max-xs:py-[16px] max-xs:pl-[20px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
