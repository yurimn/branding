import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function SiteNav() {
  return (
    <header className="border-sea-line/20 bg-canvas/40 fixed top-0 left-0 z-[var(--z-nav)] w-full border-b backdrop-blur-[18px]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-[min(100%,var(--max-page))] items-center justify-between px-[var(--gutter)] py-[14px]"
      >
        <Link
          href="/"
          className="text-ink inline-flex min-h-[44px] items-center gap-[12px] font-mono text-[0.88rem] font-[520] no-underline"
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            className="text-sea-deep"
            shapeRendering="crispEdges"
          >
            <path
              fill="currentColor"
              d="M8 0h4v4h4v4h4v4h-4v4h-4v4H8v-4H4v-4H0V8h4V4h4z"
            />
            <path fill="var(--color-sun-glint)" d="M8 8h4v4H8z" />
          </svg>
          Yurim Lee
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
