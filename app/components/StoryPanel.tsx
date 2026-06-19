import type { ReactNode } from "react";

export type StoryPanelAlign = "left" | "right" | "wide" | "closing";

type StoryPanelProps = {
  id: string;
  eyebrow: string;
  title: string;
  align?: StoryPanelAlign;
  children: ReactNode;
};

export function StoryPanel({
  id,
  eyebrow,
  title,
  align = "left",
  children,
}: StoryPanelProps) {
  return (
    <section
      className={`story-panel story-panel--${align}`}
      aria-labelledby={id}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}
