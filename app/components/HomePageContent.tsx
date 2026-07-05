"use client";

import Link from "next/link";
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
import { YoonseulBackground } from "./YoonseulBackground";
import { landingHero } from "../data/landing";
import { projects } from "../data/projects";
import {
  resumeAwards,
  resumeEducation,
  resumeExperience,
} from "../data/resume";

const sectionClass =
  "grid grid-cols-[minmax(220px,0.32fr)_minmax(0,1fr)] gap-[56px] border-t border-sea-line/30 py-[80px] max-md:grid-cols-1 max-md:gap-[28px] max-md:py-[40px]";
const sectionHeaderClass = "sticky top-[32px] self-start max-md:static";
const sectionNumberClass =
  "mb-[16px] block font-mono text-[clamp(1.9rem,4.8vw,3.7rem)] font-[720] leading-[0.8] text-sea-deep/15 max-xs:text-[2.35rem]";
const sectionTitleClass =
  "mt-[16px] max-w-[300px] text-[clamp(1.85rem,4vw,3.15rem)] font-[720] leading-none text-ink max-md:max-w-[620px] max-xs:text-[clamp(1.72rem,10vw,2.65rem)]";
const sectionCopyClass =
  "mt-[16px] max-w-[280px] text-[0.9rem] leading-[1.68] text-ink-muted max-md:max-w-[560px]";
export function HomePageContent() {
  const heroRef = useRef<HTMLElement | null>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);
  const featuredProject = projects[0];

  return (
    <main className="yds-page-shell">
      <HomeSnapScroll firstSectionRef={firstSectionRef} heroRef={heroRef} />
      <YoonseulBackground />
      <LandingHero content={landingHero} ref={heroRef} />

      <div className="yds-page-width relative z-[var(--z-content)] grid gap-[32px] py-[48px] pb-[128px] max-md:gap-[48px] max-md:pt-[24px] max-md:pb-[96px]">
        <section
          className={sectionClass}
          aria-labelledby="education-title"
          ref={firstSectionRef}
        >
          <div className={sectionHeaderClass}>
            <span className={sectionNumberClass}>01</span>
            <p className="yds-eyebrow">Education</p>
            <h2 className={sectionTitleClass} id="education-title">
              Learning Curve
            </h2>
            <p className={sectionCopyClass}>
              문제를 구조화하고 오래 붙잡는 힘을 만든 시간입니다.
            </p>
          </div>
          <Timeline className="gap-[16px]">
            {resumeEducation.map((item) => (
              <TimelineItem date={item.period} key={item.school}>
                <EducationTimelineCard
                  program={item.program}
                  school={item.school}
                />
              </TimelineItem>
            ))}
          </Timeline>
        </section>

        <section className={sectionClass} aria-labelledby="experience-title">
          <div className={sectionHeaderClass}>
            <span className={sectionNumberClass}>02</span>
            <p className="yds-eyebrow">Experience</p>
            <h2 className={sectionTitleClass} id="experience-title">
              Work Timeline
            </h2>
            <p className={sectionCopyClass}>
              빠르게 만들고, 배포하고, 실제 지표와 사용자 반응을 보며
              개선했습니다.
            </p>
          </div>
          <Timeline>
            {resumeExperience.map((item) => (
              <TimelineItem date={item.period} key={item.company}>
                <ExperienceTimelineCard
                  company={item.company}
                  role={item.role}
                  summary={item.summary}
                />
              </TimelineItem>
            ))}
          </Timeline>
        </section>

        <section className={sectionClass} aria-labelledby="awards-title">
          <div className={sectionHeaderClass}>
            <span className={sectionNumberClass}>03</span>
            <p className="yds-eyebrow">Awards</p>
            <h2 className={sectionTitleClass} id="awards-title">
              Proof of Depth
            </h2>
            <p className={sectionCopyClass}>
              알고리즘, 데이터베이스, 연구와 문제 해결에서 쌓은 기록입니다.
            </p>
          </div>
          <Timeline className="gap-[16px]">
            {resumeAwards.map((award) => (
              <TimelineItem date={award.date} key={award.title}>
                <AwardTimelineCard
                  organization={award.organization}
                  title={award.title}
                />
              </TimelineItem>
            ))}
          </Timeline>
        </section>

        <section
          className={`${sectionClass} pb-[80px]`}
          aria-labelledby="projects-title"
        >
          <div className={sectionHeaderClass}>
            <span className={sectionNumberClass}>04</span>
            <p className="yds-eyebrow">Projects</p>
            <h2 className={sectionTitleClass} id="projects-title">
              Shipped Things
            </h2>
            <p className={sectionCopyClass}>
              작은 아이디어를 실제 스토어와 웹사이트까지 연결합니다.
            </p>
          </div>
          <div className="grid gap-[24px]">
            <Timeline showLine={false}>
              <TimelineItem date="Shipped">
                <ProjectCard project={featuredProject} titleAs="h3" />
              </TimelineItem>
            </Timeline>
            <Link
              href="/projects"
              className="rounded-pill border-sea-deep/65 bg-ink text-surface hover:bg-sea-deep inline-flex min-h-[46px] w-fit items-center gap-[12px] border px-[16px] py-[11px] text-[0.92rem] font-[540] no-underline transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-x-[6px] active:translate-x-[2px] active:translate-y-px"
              aria-label="프로젝트 목록으로 이동"
            >
              <span>프로젝트 더 보기</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
