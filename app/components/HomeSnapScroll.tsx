"use client";

import { RefObject, useEffect } from "react";

type HomeSnapScrollProps = {
  firstSectionRef: RefObject<HTMLElement | null>;
  heroRef: RefObject<HTMLElement | null>;
};

const WHEEL_THRESHOLD = 8;
const SNAP_LOCK_MS = 760;

export function HomeSnapScroll({
  firstSectionRef,
  heroRef,
}: HomeSnapScrollProps) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let lockedUntil = 0;

    function lock() {
      lockedUntil = Date.now() + SNAP_LOCK_MS;
    }

    function handleWheel(event: WheelEvent) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;
      if (Date.now() < lockedUntil) {
        event.preventDefault();
        return;
      }

      const first = firstSectionRef.current;
      const hero = heroRef.current;
      if (!first || !hero) return;

      const scrollY = window.scrollY;
      const firstTop = first.getBoundingClientRect().top + scrollY;
      const heroExitZone = hero.offsetHeight * 0.72;
      const firstEntryZone = firstTop + 120;

      if (event.deltaY > 0 && scrollY < heroExitZone) {
        event.preventDefault();
        lock();
        first.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (event.deltaY < 0 && scrollY > 24 && scrollY < firstEntryZone) {
        event.preventDefault();
        lock();
        hero.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [firstSectionRef, heroRef]);

  return null;
}
