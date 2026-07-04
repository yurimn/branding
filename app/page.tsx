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
            <h2 id="education-title">Learning Curve</h2>
            <p className="resume-section__copy">
              문제를 구조화하고 오래 붙잡는 힘을 만든 시간입니다.
            </p>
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
            <h2 id="experience-title">Work Timeline</h2>
            <p className="resume-section__copy">
              빠르게 만들고, 배포하고, 실제 지표와 사용자 반응을 보며 개선했습니다.
            </p>
          </div>
          <div className="resume-timeline">
            {resumeExperience.map((item) => (
              <article className="timeline-item timeline-item--experience" key={item.company}>
                <div className="timeline-date">
                  <time>{item.period}</time>
                </div>
                <div className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <div className="timeline-card__header">
                    <p className="resume-role">{item.role}</p>
                    <h3>{item.company}</h3>
                  </div>
                  <p className="resume-summary">{item.summary}</p>
                  <ul className="resume-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="awards-title">
          <div className="resume-section__header">
            <span className="resume-section__number">03</span>
            <p className="eyebrow">Awards</p>
            <h2 id="awards-title">Proof of Depth</h2>
            <p className="resume-section__copy">
              알고리즘, 데이터베이스, 연구와 문제 해결에서 쌓은 기록입니다.
            </p>
          </div>
          <div className="resume-timeline resume-timeline--compact">
            {resumeAwards.map((award) => (
              <article className="timeline-item timeline-item--award" key={award.title}>
                <div className="timeline-date">
                  <time>{award.date}</time>
                </div>
                <div className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <h3>{award.title}</h3>
                  <p>{award.organization}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section resume-section--projects" aria-labelledby="projects-title">
          <div className="resume-section__header">
            <span className="resume-section__number">04</span>
            <p className="eyebrow">Projects</p>
            <h2 id="projects-title">Shipped Things</h2>
            <p className="resume-section__copy">
              작은 아이디어를 실제 스토어와 웹사이트까지 연결합니다.
            </p>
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
