"use client";

import type { ReactNode, Ref } from "react";
import { useRef } from "react";
import { HomeSnapScroll } from "./HomeSnapScroll";
import { LandingHero } from "./LandingHero";
import {
  AwardTimelineCard,
  EducationTimelineCard,
  ExperienceTimelineCard,
  ProjectCard,
} from "./TimelineCards";
import { Timeline, TimelineItem } from "./Timeline";
import { landingHero } from "../data/landing";
import { projects } from "../data/projects";
import {
  resumeAwards,
  resumeEducation,
  resumeExperience,
} from "../data/resume";

const sectionClass =
  "scroll-mt-[96px] grid grid-cols-[minmax(220px,0.32fr)_minmax(0,1fr)] gap-[56px] border-t border-sea-line/30 py-[80px] max-md:scroll-mt-[84px] max-md:grid-cols-1 max-md:gap-[28px] max-md:py-[40px]";
const sectionHeaderClass = "sticky top-[88px] self-start max-md:static";
const sectionNumberClass =
  "mb-[16px] block font-mono text-[clamp(1.9rem,4.8vw,3.7rem)] font-[720] leading-[0.8] text-sea-deep/15 dark:text-sea-deep/25 max-xs:text-[2.35rem]";
const sectionTitleClass =
  "mt-[16px] max-w-[300px] text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.12] text-ink max-md:max-w-[620px] max-xs:text-[2rem]";
const sectionCopyClass =
  "mt-[16px] max-w-[280px] text-[0.9rem] leading-[1.68] text-ink-muted max-md:max-w-[560px]";

type HomeSectionProps = {
  children: ReactNode;
  copy: string;
  id: string;
  eyebrow: string;
  number: string;
  ref?: Ref<HTMLElement>;
  title: string;
  compactBottom?: boolean;
};

function HomeSection({
  children,
  compactBottom = false,
  copy,
  eyebrow,
  id,
  number,
  ref,
  title,
}: HomeSectionProps) {
  return (
    <section
      className={compactBottom ? `${sectionClass} pb-[80px]` : sectionClass}
      aria-labelledby={id}
      ref={ref}
    >
      <div className={sectionHeaderClass}>
        <span className={sectionNumberClass}>{number}</span>
        <p className="yds-eyebrow">{eyebrow}</p>
        <h2 className={sectionTitleClass} id={id}>
          {title}
        </h2>
        <p className={sectionCopyClass}>{copy}</p>
      </div>
      {children}
    </section>
  );
}

export function HomePageContent() {
  const heroRef = useRef<HTMLElement | null>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);
  const projectsSectionRef = useRef<HTMLElement | null>(null);

  function scrollToProjects() {
    projectsSectionRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }

  return (
    <main id="main-content" className="yds-page-shell">
      <HomeSnapScroll firstSectionRef={firstSectionRef} heroRef={heroRef} />
      <LandingHero
        content={landingHero}
        onCtaClick={scrollToProjects}
        ref={heroRef}
      />

      <div className="yds-page-width relative z-[var(--z-content)] grid gap-[32px] py-[48px] pb-[128px] max-md:gap-[48px] max-md:pt-[24px] max-md:pb-[96px]">
        <HomeSection
          copy="문제를 구조화하고 오래 붙잡는 힘을 만든 시간입니다."
          eyebrow="Education"
          id="education-title"
          number="01"
          ref={firstSectionRef}
          title="Learning Curve"
        >
          <Timeline className="gap-[16px]">
            {resumeEducation.map((item) => (
              <TimelineItem date={item.period} key={item.school}>
                <EducationTimelineCard
                  program={item.program}
                  school={item.school}
                  logo={item.logo}
                />
              </TimelineItem>
            ))}
          </Timeline>
        </HomeSection>

        <HomeSection
          copy="빠르게 만들고, 배포하고, 실제 지표와 사용자 반응을 보며 개선했습니다."
          eyebrow="Experience"
          id="experience-title"
          number="02"
          title="Work Timeline"
        >
          <Timeline>
            {resumeExperience.map((item) => (
              <TimelineItem date={item.period} key={item.company}>
                <ExperienceTimelineCard
                  company={item.company}
                  role={item.role}
                  summary={item.summary}
                  site={item.site}
                />
              </TimelineItem>
            ))}
          </Timeline>
        </HomeSection>

        <HomeSection
          copy="알고리즘, 데이터베이스, 연구와 문제 해결에서 쌓은 기록입니다."
          eyebrow="Awards"
          id="awards-title"
          number="03"
          title="Proof of Depth"
        >
          <Timeline className="gap-[16px]">
            {resumeAwards.map((award) => (
              <TimelineItem date={award.date} key={award.title}>
                <AwardTimelineCard
                  organization={award.organization}
                  title={award.title}
                  paperHref={award.paperHref}
                />
              </TimelineItem>
            ))}
          </Timeline>
        </HomeSection>

        <HomeSection
          compactBottom
          copy="앱과 웹을 만들고, 강의와 대회 문제로 배움을 나눈 기록입니다."
          eyebrow="Projects"
          id="projects-title"
          number="04"
          ref={projectsSectionRef}
          title="Project Archive"
        >
          <Timeline>
            {projects.map((project) => (
              <TimelineItem date={project.period} key={project.slug}>
                <ProjectCard project={project} titleAs="h3" />
              </TimelineItem>
            ))}
          </Timeline>
        </HomeSection>
      </div>
    </main>
  );
}
