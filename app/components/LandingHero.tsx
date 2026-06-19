import { ButtonLink } from "./ButtonLink";
import { SiteNav } from "./SiteNav";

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
};

export function LandingHero({ content }: LandingHeroProps) {
  return (
    <section className="landing-hero" aria-labelledby="hero-title">
      <SiteNav current="home" />
      <div className="landing-hero__content">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 id="hero-title">{content.title}</h1>
        <p className="landing-hero__lede">{content.lede}</p>
        <ButtonLink href={content.cta.href}>{content.cta.label}</ButtonLink>
      </div>
      <p className="landing-hero__whisper" aria-hidden="true">
        {content.whisper}
      </p>
    </section>
  );
}
