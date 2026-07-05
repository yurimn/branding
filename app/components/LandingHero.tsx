import { ButtonLink } from "./ButtonLink";
import { SiteNav } from "./SiteNav";
import type { Ref } from "react";

export type LandingHeroContent = {
  eyebrow: string;
  title: string;
  lede: string;
  cta: {
    href: string;
    label: string;
  };
  whisper: string;
};

type LandingHeroProps = {
  content: LandingHeroContent;
  ref?: Ref<HTMLElement>;
};

export function LandingHero({ content, ref }: LandingHeroProps) {
  const titleLines = content.title.split("\n");

  return (
    <section
      className="relative isolate z-[var(--z-content)] min-h-svh after:pointer-events-none after:absolute after:bottom-[10vh] after:right-[-4vw] after:z-[var(--z-veil)] after:content-['SYSTEMS'] after:text-[clamp(3.4rem,12vw,9rem)] after:font-[820] after:leading-[0.8] after:text-sea-deep/5"
      aria-labelledby="hero-title"
      ref={ref}
    >
      <SiteNav current="home" />
      <div className="yds-page-width relative z-[var(--z-content)] flex min-h-svh flex-col justify-center gap-[24px] py-[96px] pb-[80px] max-xs:justify-end max-xs:pb-[88px]">
        <p className="yds-eyebrow w-fit rounded-pill border border-sea-deep/15 bg-canvas/45 px-[11px] py-[8px] text-ink backdrop-blur-[18px]">
          {content.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="max-w-[860px] text-[clamp(2.9rem,7.6vw,6.35rem)] font-[780] leading-[0.94] tracking-0 text-ink"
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
        <p className="max-w-[680px] text-[clamp(0.98rem,1.2vw,1.1rem)] leading-[1.55] text-ink-soft">
          {content.lede}
        </p>
        <ButtonLink href={content.cta.href}>{content.cta.label}</ButtonLink>
      </div>
      <p
        className="absolute bottom-[28px] right-[var(--gutter)] z-[var(--z-content)] max-w-[420px] font-mono text-[0.75rem] text-sea-deep/70 max-xs:hidden"
        aria-hidden="true"
      >
        {content.whisper}
      </p>
    </section>
  );
}
