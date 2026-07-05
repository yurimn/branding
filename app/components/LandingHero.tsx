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
      className="after:text-sea-deep/5 relative isolate z-[var(--z-content)] min-h-svh after:pointer-events-none after:absolute after:right-[-4vw] after:bottom-[10vh] after:z-[var(--z-veil)] after:text-[clamp(3.4rem,12vw,9rem)] after:leading-[0.8] after:font-[820] after:content-['SYSTEMS']"
      aria-labelledby="hero-title"
      ref={ref}
    >
      <div className="yds-page-width max-xs:justify-end max-xs:pb-[88px] relative z-[var(--z-content)] flex min-h-svh flex-col justify-center gap-[24px] py-[96px] pb-[80px]">
        <p className="yds-eyebrow rounded-pill border-sea-deep/15 bg-canvas/45 text-ink w-fit border px-[11px] py-[8px] backdrop-blur-[18px]">
          {content.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="tracking-0 text-ink max-w-[860px] text-[clamp(2.9rem,7.6vw,6.35rem)] leading-[0.94] font-[780]"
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
        <p className="text-ink-soft max-w-[680px] text-[clamp(0.98rem,1.2vw,1.1rem)] leading-[1.55]">
          {content.lede}
        </p>
        <button
          className="rounded-pill border-sea-deep/80 bg-ink text-surface shadow-yoonseul-soft hover:bg-sea-deep inline-flex min-h-[46px] w-fit items-center justify-center border px-[18px] py-[12px] text-[0.95rem] font-[540] transition-[background-color,border-color,color,transform,box-shadow] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-y-[-2px] active:translate-y-px"
          onClick={onCtaClick}
          type="button"
        >
          {content.cta.label}
        </button>
      </div>
      <p
        className="text-sea-deep/70 max-xs:hidden absolute right-[var(--gutter)] bottom-[28px] z-[var(--z-content)] max-w-[420px] font-mono text-[0.75rem]"
        aria-hidden="true"
      >
        {content.whisper}
      </p>
    </section>
  );
}
