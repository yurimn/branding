"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HomeSnapScroll } from "./HomeSnapScroll";
import { LandingHero } from "./LandingHero";
import { YoonseulBackground } from "./YoonseulBackground";
import { landingHero } from "../data/landing";
import { resumeAwards, resumeEducation, resumeExperience } from "../data/resume";

const sectionClass =
  "grid grid-cols-[minmax(220px,0.32fr)_minmax(0,1fr)] gap-[56px] border-t border-sea-line/30 py-[80px] max-md:grid-cols-1 max-md:gap-[28px] max-md:py-[40px]";
const sectionHeaderClass = "sticky top-[32px] self-start max-md:static";
const sectionNumberClass =
  "mb-[16px] block font-mono text-[clamp(1.9rem,4.8vw,3.7rem)] font-[720] leading-[0.8] text-sea-deep/15 max-xs:text-[2.35rem]";
const sectionTitleClass =
  "mt-[16px] max-w-[300px] text-[clamp(1.85rem,4vw,3.15rem)] font-[720] leading-none text-ink max-md:max-w-[620px] max-xs:text-[clamp(1.72rem,10vw,2.65rem)]";
const sectionCopyClass =
  "mt-[16px] max-w-[280px] text-[0.9rem] leading-[1.68] text-ink-muted max-md:max-w-[560px]";
const linePanelClass =
  "yds-glass-line rounded-sm border-l border-l-sea-line/35 p-[20px] pl-[24px]";
const timelineClass =
  "relative grid gap-[28px] before:absolute before:bottom-[14px] before:left-[158px] before:top-[14px] before:w-px before:bg-[linear-gradient(180deg,rgba(23,76,82,0),rgba(23,76,82,0.18)_12%,rgba(23,76,82,0.14)_88%,rgba(23,76,82,0))] before:content-[''] max-md:before:left-[112px] max-xs:gap-[20px] max-xs:before:left-[7px]";
const timelineItemClass =
  "relative grid grid-cols-[128px_60px_minmax(0,1fr)] items-start gap-[16px] max-md:grid-cols-[82px_36px_minmax(0,1fr)] max-md:gap-[12px] max-xs:grid-cols-[14px_minmax(0,1fr)] max-xs:gap-[16px]";
const timelineDateClass =
  "pt-[8px] text-right font-mono text-[0.76rem] font-[620] leading-[1.4] text-sea-deep/65 max-md:text-[0.68rem] max-xs:col-start-2 max-xs:row-start-1 max-xs:p-0 max-xs:text-left";
const timelineDotClass =
  "relative z-[1] mx-auto mt-[12px] h-[9px] w-[9px] rounded-pill border-2 border-canvas bg-sea-deep shadow-[0_0_0_1px_rgba(23,76,82,0.18),0_0_0_7px_rgba(220,237,234,0.5)] max-xs:col-start-1 max-xs:row-span-2 max-xs:row-start-1 max-xs:mt-[5px] max-xs:h-[11px] max-xs:w-[11px]";
const timelineCardClass =
  "grid gap-[16px] rounded-sm border-l border-sea-line/35 bg-[linear-gradient(90deg,rgba(220,237,234,0.22),rgba(248,250,249,0))] py-[24px] pl-[24px] transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-x-[3px] hover:border-sea-deep/30 hover:bg-[linear-gradient(90deg,rgba(220,237,234,0.34),rgba(248,250,249,0))] max-xs:col-start-2 max-xs:py-[16px] max-xs:pl-[20px]";
const timelineTitleClass =
  "text-[clamp(1.14rem,1.55vw,1.45rem)] font-[650] leading-[1.2] text-ink";
const roleClass =
  "mb-[8px] font-mono text-[0.78rem] font-[560] text-sea-deep";

export function HomePageContent() {
  const heroRef = useRef<HTMLElement | null>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);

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
          <div className="grid gap-[20px]">
            {resumeEducation.map((item) => (
              <article
                className={`${linePanelClass} flex items-start justify-between gap-[24px] max-xs:flex-col`}
                key={item.school}
              >
                <div>
                  <h3 className={timelineTitleClass}>{item.school}</h3>
                  <p className="leading-[1.65] text-ink-soft">{item.program}</p>
                </div>
                <time className="shrink-0 font-mono text-[0.82rem] text-sea-deep/70">
                  {item.period}
                </time>
              </article>
            ))}
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="experience-title">
          <div className={sectionHeaderClass}>
            <span className={sectionNumberClass}>02</span>
            <p className="yds-eyebrow">Experience</p>
            <h2 className={sectionTitleClass} id="experience-title">
              Work Timeline
            </h2>
            <p className={sectionCopyClass}>
              빠르게 만들고, 배포하고, 실제 지표와 사용자 반응을 보며 개선했습니다.
            </p>
          </div>
          <div className={timelineClass}>
            {resumeExperience.map((item) => (
              <article className={timelineItemClass} key={item.company}>
                <div className={timelineDateClass}>
                  <time>{item.period}</time>
                </div>
                <div className={timelineDotClass} aria-hidden="true" />
                <div className={timelineCardClass}>
                  <div className="grid gap-[8px]">
                    <p className={roleClass}>{item.role}</p>
                    <h3 className={timelineTitleClass}>{item.company}</h3>
                  </div>
                  <p className="max-w-[820px] leading-[1.65] text-ink-soft">
                    {item.summary}
                  </p>
                  <ul className="grid gap-[16px] text-ink-soft">
                    {item.highlights.map((highlight, index) => (
                      <li
                        className="grid grid-cols-[42px_minmax(0,1fr)] gap-[16px] leading-[1.65]"
                        key={highlight}
                      >
                        <span className="font-mono text-[0.8rem] font-[700] text-sea-deep/35">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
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
          <div className={`${timelineClass} gap-[16px]`}>
            {resumeAwards.map((award) => (
              <article className={timelineItemClass} key={award.title}>
                <div className={timelineDateClass}>
                  <time>{award.date}</time>
                </div>
                <div className={timelineDotClass} aria-hidden="true" />
                <div className={`${timelineCardClass} gap-[8px] py-[16px]`}>
                  <h3 className={timelineTitleClass}>{award.title}</h3>
                  <p className="leading-[1.65] text-ink-soft">
                    {award.organization}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${sectionClass} pb-[80px]`} aria-labelledby="projects-title">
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
          <div>
            <Link
              href="/nemodemic"
              className="yds-glass-line grid grid-cols-[92px_minmax(0,1fr)] items-center gap-[24px] rounded-sm p-[24px] text-inherit no-underline transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-x-[3px] hover:border-sea-deep/25 hover:bg-sea-glass/25 max-xs:grid-cols-[64px_minmax(0,1fr)] max-xs:gap-[16px] max-xs:p-[16px]"
            >
              <div
                className="grid h-[76px] w-[76px] place-items-center rounded-[22px] border border-sea-deep/20 bg-canvas/55 shadow-[inset_0_1px_14px_rgba(255,255,255,0.68)] max-xs:h-[58px] max-xs:w-[58px] max-xs:rounded-[18px]"
                aria-hidden="true"
              >
                <Image
                  src="/nemodemic/green-mini.png"
                  alt=""
                  width={78}
                  height={78}
                  sizes="78px"
                  className="h-[54px] w-[54px] object-contain saturate-[1.16] contrast-[1.08] max-xs:h-[42px] max-xs:w-[42px]"
                />
              </div>
              <div className="grid gap-[8px]">
                <p className={roleClass}>Mobile Game / Personal Project</p>
                <h3 className={timelineTitleClass}>네모데믹</h3>
                <p className="leading-[1.65] text-ink-soft">
                  격자 위에서 전염을 막고 생존을 설계하는 전략 퍼즐 게임입니다.
                  기획부터 개발, 스토어 출시와 브랜딩 페이지까지 직접 만들었습니다.
                </p>
              </div>
            </Link>
            <Link
              href="/projects"
              className="mt-[24px] inline-flex min-h-[46px] w-fit items-center gap-[12px] rounded-pill border border-sea-deep/65 bg-ink px-[16px] py-[11px] text-[0.92rem] font-[540] text-surface no-underline transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-x-[6px] hover:bg-sea-deep active:translate-x-[2px] active:translate-y-px"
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
