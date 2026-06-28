import { SiteNav } from "../components/SiteNav";
import { YoonseulBackground } from "../components/YoonseulBackground";

const nemodemicLinks = [
  {
    label: "Development Notes",
    title: "How Nemodemic was made",
    description:
      "A short write-up on the thinking behind the puzzle, from concept to release.",
    href: "https://yurims-diary.tistory.com/3",
  },
  {
    label: "App Store",
    title: "Download for iPhone",
    description:
      "Play Nemodemic on iOS and keep the escape route in your pocket.",
    href: "https://apps.apple.com/kr/app/%EB%84%A4%EB%AA%A8%EB%8D%B0%EB%AF%B9/id6757725643",
  },
  {
    label: "Google Play",
    title: "Download for Android",
    description:
      "Install the Android version and start solving the infection spread.",
    href: "https://play.google.com/store/apps/details?id=kr.yurim.nemodemic",
  },
];

export const metadata = {
  title: "Nemodemic / Yurim Lee",
  description:
    "Nemodemic is a compact strategy puzzle game about reading infection patterns and finding the escape route.",
};

export default function NemodemicPage() {
  return (
    <main className="nemodemic-page">
      <YoonseulBackground />
      <SiteNav staticPosition />

      <section className="nemodemic-hero" aria-labelledby="nemodemic-title">
        <div className="nemodemic-hero__copy">
          <p className="eyebrow">Nemodemic</p>
          <h1 id="nemodemic-title">A quiet strategy puzzle about escaping the spread.</h1>
          <p>
            네모데믹은 감염이 퍼지는 판을 읽고, 제한된 움직임 안에서 출구를
            찾아내는 모바일 퍼즐 게임입니다. 작은 보드 위에서 경로, 타이밍,
            선택의 순서를 차분하게 계산하게 만듭니다.
          </p>
        </div>

        <div className="nemodemic-card" aria-label="Product summary">
          <span>Mobile puzzle game</span>
          <strong>iOS · Android</strong>
          <p>
            Built for short sessions, clear rules, and that satisfying moment
            when one careful route unlocks the board.
          </p>
        </div>
      </section>

      <section className="nemodemic-links" aria-label="Nemodemic links">
        {nemodemicLinks.map((link) => (
          <a
            className="nemodemic-link-card"
            href={link.href}
            key={link.href}
            rel="noreferrer"
            target="_blank"
          >
            <span>{link.label}</span>
            <strong>{link.title}</strong>
            <p>{link.description}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
