"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.classList.toggle("light", theme === "light");
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const initialTheme = getPreferredTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    function syncTheme() {
      const next = getPreferredTheme();
      setTheme(next);
      applyTheme(next);
    }
    media.addEventListener("change", syncTheme);
    window.addEventListener("storage", syncTheme);
    return () => {
      media.removeEventListener("change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {}
    applyTheme(nextTheme);
  }

  return (
    <button
      type="button"
      className="rounded-pill border-sea-line/55 bg-surface/36 hover:border-sea-deep/35 hover:bg-sea-glass/55 text-ink-soft relative inline-flex h-[44px] w-[64px] items-center border p-[3px] backdrop-blur-[18px] transition-[background-color,border-color,color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] active:translate-y-px"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-checked={theme === "dark"}
      role="switch"
    >
      <span
        className="rounded-pill bg-surface shadow-yoonseul-soft text-ink absolute top-[9px] left-[6px] grid h-[24px] w-[24px] place-items-center transition-transform duration-[180ms] ease-[var(--ease-yoonseul)] data-[theme=dark]:translate-x-[26px]"
        data-theme={theme}
      >
        {theme === "dark" ? (
          <svg
            aria-hidden="true"
            className="h-[13px] w-[13px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.9"
            viewBox="0 0 24 24"
          >
            <path d="M20.99 13.02A8.5 8.5 0 0 1 10.98 3.01a7.5 7.5 0 1 0 10.01 10.01Z" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            className="h-[13px] w-[13px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.9"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        )}
      </span>
      <span className="sr-only">
        {theme === "dark" ? "Dark mode" : "Light mode"}
      </span>
      <svg
        aria-hidden="true"
        className="ml-[5px] h-[11px] w-[11px] opacity-55"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
      </svg>
      <svg
        aria-hidden="true"
        className="mr-[5px] ml-auto h-[11px] w-[11px] opacity-55"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M20.99 13.02A8.5 8.5 0 0 1 10.98 3.01a7.5 7.5 0 1 0 10.01 10.01Z" />
      </svg>
    </button>
  );
}
