import type { Ref } from "react";

export type LandingHeroContent = {
  eyebrow: string;
  title: string;
  lede: string;
  cta: {
    label: string;
  };
  whisper: string;
};

type LandingHeroProps = {
  content: LandingHeroContent;
  onCtaClick?: () => void;
  ref?: Ref<HTMLElement>;
};

export function LandingHero({ content, onCtaClick, ref }: LandingHeroProps) {
  const titleLines = content.title.split("\n");

  return (
    <section
      className="relative isolate z-[var(--z-content)] min-h-svh"
      aria-labelledby="hero-title"
      ref={ref}
    >
      <div className="yds-page-width max-xs:justify-end max-xs:pb-[88px] relative z-[var(--z-content)] flex min-h-svh flex-col justify-center gap-[24px] py-[96px] pb-[80px]">
        <p className="yds-eyebrow text-ink w-fit">{content.eyebrow}</p>
        <h1
          id="hero-title"
          className="tracking-0 text-ink max-xs:text-[clamp(2.5rem,12vw,3.5rem)] max-w-[860px] text-[clamp(3rem,7.6vw,6rem)] leading-[1.05] font-normal"
        >
          {titleLines.map((line, index) => (
            <span
              key={line}
              className={index === 1 ? "text-sea-deep" : undefined}
            >
              {line}
              {index < titleLines.length - 1 ? <br /> : null}
            </span>
          ))}
        </h1>
        <p className="text-ink-soft max-w-full text-[clamp(0.98rem,1.2vw,1.1rem)] leading-[1.55] whitespace-pre-line">
          {content.lede}
        </p>
        <button
          className="yds-pixel-button border-sea-deep/80 bg-ink text-surface hover:bg-sea-deep inline-flex min-h-[46px] w-fit items-center justify-center gap-[16px] border px-[18px] py-[12px] text-[0.95rem] font-[540] transition-[background-color,border-color,color,transform,box-shadow] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-y-[-2px] active:translate-y-px"
          onClick={onCtaClick}
          type="button"
        >
          {content.cta.label}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <p
        className="text-sea-deep/70 max-xs:hidden absolute right-[var(--gutter)] bottom-[28px] z-[var(--z-content)] font-mono text-[0.875rem] whitespace-nowrap"
        aria-hidden="true"
      >
        {content.whisper}
      </p>
    </section>
  );
}
