import Link from "next/link";

type SiteNavProps = {
  current?: "home" | "projects";
  staticPosition?: boolean;
};

export function SiteNav({ current, staticPosition = false }: SiteNavProps) {
  return (
    <nav
      className={`site-nav${staticPosition ? " site-nav--static" : ""}`}
      aria-label="Primary navigation"
    >
      <Link
        href="/"
        className="site-nav__mark"
        aria-current={current === "home" ? "page" : undefined}
      >
        Yurim Lee
      </Link>
      <Link
        href="/projects"
        className="site-nav__link"
        aria-current={current === "projects" ? "page" : undefined}
      >
        Work
      </Link>
    </nav>
  );
}
