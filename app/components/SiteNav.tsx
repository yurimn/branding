"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { ThemeToggle } from "./ThemeToggle";

export function SiteNav() {
  const pathname = usePathname();
  const [isPastHomeHero, setIsPastHomeHero] = useState(false);
  const isHome = pathname === "/";
  const isElevated = !isHome || isPastHomeHero;

  useEffect(() => {
    if (!isHome) {
      setIsPastHomeHero(false);
      return;
    }

    function updateNavState() {
      setIsPastHomeHero(window.scrollY >= window.innerHeight * 0.4);
    }

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState);

    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, [isHome]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 z-[var(--z-nav)] w-full transition-[background-color,border-color,box-shadow] duration-[160ms] ease-[var(--ease-yoonseul)]",
        isElevated
          ? "border-sea-line/30 bg-canvas/54 border-b backdrop-blur-[18px]"
          : "border-b border-transparent bg-transparent",
      )}
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex w-[min(100%,var(--max-page))] items-center justify-between px-[var(--gutter)] py-[14px]">
        <Link
          href="/"
          className="text-ink text-[0.88rem] font-[520] no-underline"
          aria-current={isHome ? "page" : undefined}
        >
          Yurim Lee
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
