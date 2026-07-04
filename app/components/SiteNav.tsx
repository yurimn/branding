import Link from "next/link";
import { cn } from "../design-system/utils/cn";
import { ThemeToggle } from "./ThemeToggle";

type SiteNavProps = {
  current?: "home" | "projects";
  staticPosition?: boolean;
};

export function SiteNav({ current, staticPosition = false }: SiteNavProps) {
  return (
    <nav
      className={cn(
        "z-[var(--z-nav)] flex w-[min(100%,var(--max-page))] items-center justify-between px-[var(--gutter)] py-[28px]",
        staticPosition
          ? "static mx-auto"
          : "absolute left-1/2 top-0 -translate-x-1/2",
      )}
      aria-label="Primary navigation"
    >
      <Link
        href="/"
        className="text-[0.88rem] font-[520] no-underline text-ink"
        aria-current={current === "home" ? "page" : undefined}
      >
        Yurim Lee
      </Link>
      <div className="flex items-center gap-[8px]">
        <Link
          href="/projects"
          className="inline-flex min-h-[44px] items-center rounded-pill border border-sea-line/70 bg-surface/45 px-[16px] text-[0.88rem] font-[520] text-ink-soft no-underline backdrop-blur-[18px] transition-[background-color,color,border-color] duration-[160ms] ease-[var(--ease-yoonseul)] hover:bg-sea-glass/75 hover:text-ink"
          aria-current={current === "projects" ? "page" : undefined}
        >
          Work
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
