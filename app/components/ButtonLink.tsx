import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-pill inline-flex min-h-[46px] w-fit items-center justify-center px-[18px] py-[12px] text-[0.95rem] font-[540] no-underline transition-[background-color,border-color,color,transform,box-shadow] duration-[160ms] ease-[var(--ease-yoonseul)]",
        variant === "primary" &&
          "border-sea-deep/80 bg-ink text-surface shadow-yoonseul-soft hover:bg-sea-deep border hover:translate-y-[-2px] active:translate-y-px",
      )}
    >
      {children}
    </Link>
  );
}
