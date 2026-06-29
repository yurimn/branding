import Link from "next/link";
import Image from "next/image";
import { LandingHero } from "./components/LandingHero";
import { YoonseulBackground } from "./components/YoonseulBackground";
import { landingHero } from "./data/landing";
import { resumeAwards, resumeEducation, resumeExperience } from "./data/resume";

export default function Home() {
  return (
    <main className="landing resume-landing">
      <YoonseulBackground />
      <LandingHero content={landingHero} />

      <div className="resume-story">
        <section className="resume-section" aria-labelledby="education-title">
          <div className="resume-section__header">
            <span className="resume-section__number">01</span>
            <p className="eyebrow">Education</p>
            <h2 id="education-title">깊게 파고드는 기반</h2>
          </div>
          <div className="resume-list">
            {resumeEducation.map((item) => (
              <article className="resume-entry" key={item.school}>
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.program}</p>
                </div>
                <time>{item.period}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="experience-title">
          <div className="resume-section__header">
            <span className="resume-section__number">02</span>
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">상상을 서비스로 바꾼 시간</h2>
          </div>
          <div className="resume-list resume-list--wide">
            {resumeExperience.map((item) => (
              <article className="resume-entry resume-entry--stack" key={item.company}>
                <div className="resume-entry__topline">
                  <div>
                    <p className="resume-role">{item.role}</p>
                    <h3>{item.company}</h3>
                  </div>
                  <time>{item.period}</time>
                </div>
                <p className="resume-summary">{item.summary}</p>
                <ul className="resume-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="awards-title">
          <div className="resume-section__header">
            <span className="resume-section__number">03</span>
            <p className="eyebrow">Awards</p>
            <h2 id="awards-title">문제를 끝까지 풀어낸 증거</h2>
          </div>
          <div className="award-list">
            {resumeAwards.map((award) => (
              <article className="award-item" key={award.title}>
                <div>
                  <h3>{award.title}</h3>
                  <p>{award.organization}</p>
                </div>
                <time>{award.date}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section resume-section--projects" aria-labelledby="projects-title">
          <div className="resume-section__header">
            <span className="resume-section__number">04</span>
            <p className="eyebrow">Projects</p>
            <h2 id="projects-title">혼자서도 출시까지</h2>
          </div>
          <Link href="/nemodemic" className="resume-project-card">
            <div className="resume-project-card__icon" aria-hidden="true">
              <Image
                src="/nemodemic/green-mini.png"
                alt=""
                width={78}
                height={78}
                sizes="78px"
              />
            </div>
            <div className="resume-project-card__body">
              <p className="resume-role">Mobile Game / Personal Project</p>
              <h3>네모데믹</h3>
              <p>
                격자 위에서 전염을 막고 생존을 설계하는 전략 퍼즐 게임입니다.
                기획부터 개발, 스토어 출시와 브랜딩 페이지까지 직접 만들었습니다.
              </p>
            </div>
          </Link>
          <Link href="/projects" className="resume-project-arrow" aria-label="프로젝트 목록으로 이동">
            <span>프로젝트 더 보기</span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
