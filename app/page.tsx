import Link from "next/link";
import { ButtonLink } from "./components/ButtonLink";
import { LandingHero } from "./components/LandingHero";
import { StoryPanel } from "./components/StoryPanel";
import { YoonseulBackground } from "./components/YoonseulBackground";
import { landingHero, landingStory } from "./data/landing";
import { getVisitorInfo } from "./lib/server/visitor";

export default async function Home() {
  const visitor = await getVisitorInfo();
  const heroContent = {
    ...landingHero,
    lede: `${visitor.intro} I make things people willingly stay with, and I try not to forget what I love.`,
  };

  return (
    <main className="landing">
      <YoonseulBackground />
      <LandingHero content={heroContent} />

      <div className="landing-story">
        {landingStory.map((section) => {
          if (section.kind === "statement") {
            return (
              <StoryPanel
                key={section.id}
                id={section.id}
                eyebrow={section.eyebrow}
                title={section.title}
                align={section.align}
              >
                <div className="story-two-column">
                  <p className="statement">{section.statement}</p>
                  <p className="story-copy">{section.copy}</p>
                </div>
              </StoryPanel>
            );
          }

          if (section.kind === "lines") {
            return (
              <StoryPanel
                key={section.id}
                id={section.id}
                eyebrow={section.eyebrow}
                title={section.title}
                align={section.align}
              >
                <div className="line-list">
                  {section.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </StoryPanel>
            );
          }

          if (section.kind === "closing") {
            return (
              <StoryPanel
                key={section.id}
                id={section.id}
                eyebrow={section.eyebrow}
                title={section.title}
                align={section.align}
              >
                <p className="story-copy">{section.copy}</p>
                <div>
                  <ButtonLink href={section.cta.href}>
                    {section.cta.label}
                  </ButtonLink>
                </div>
              </StoryPanel>
            );
          }

          return (
            <StoryPanel
              key={section.id}
              id={section.id}
              eyebrow={section.eyebrow}
              title={section.title}
              align={section.align}
            >
              <p className="story-copy">{section.copy}</p>
              {section.link ? (
                <Link href={section.link.href} className="text-link">
                  {section.link.label}
                </Link>
              ) : null}
            </StoryPanel>
          );
        })}
      </div>
    </main>
  );
}
