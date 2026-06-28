import Image from "next/image";
import { SiteNav } from "../components/SiteNav";
import { YoonseulBackground } from "../components/YoonseulBackground";

const nemodemicLinks = [
  {
    label: "Dev log",
    title: "Read the build notes",
    description:
      "A short write-up on the design thinking and release process behind the game.",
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

const featureCards = [
  {
    title: "Turn-based escape",
    body: "Move one step, then watch the infection spread. Every route is a small calculation.",
  },
  {
    title: "Directional virus logic",
    body: "Viruses spread through the grid with direction-based rules, delayed spawns, and readable patterns.",
  },
  {
    title: "Progress that persists",
    body: "Level progress, efficiency, completion, and best moves are saved for quick mobile sessions.",
  },
];

const screenshots = [
  {
    src: "/nemodemic/main.png",
    alt: "Nemodemic title screen with red and green square characters",
    label: "Title",
  },
  {
    src: "/nemodemic/ingame.png",
    alt: "Nemodemic gameplay screen showing a red virus path on a grid",
    label: "Puzzle",
  },
  {
    src: "/nemodemic/levels.png",
    alt: "Nemodemic level select screen with progress and numbered levels",
    label: "Levels",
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
          <Image
            src="/nemodemic/logo.png"
            alt="Nemodemic escape from the reds"
            width={592}
            height={378}
            className="nemodemic-logo"
            priority
          />
          <p className="eyebrow">Turn-based grid puzzle · iOS / Android</p>
          <h1 id="nemodemic-title">
            Escape the reds before the virus owns the board.
          </h1>
          <p>
            네모데믹은 플레이어가 한 칸 움직일 때마다 바이러스가 퍼지는
            턴 기반 격자 퍼즐입니다. 감염 방향, 백신 위치, 출구까지의 경로를
            읽고 가장 효율적인 탈출 순서를 찾아야 합니다.
          </p>
          <div className="nemodemic-hero__actions" aria-label="Download links">
            <a
              href="https://apps.apple.com/kr/app/%EB%84%A4%EB%AA%A8%EB%8D%B0%EB%AF%B9/id6757725643"
              rel="noreferrer"
              target="_blank"
            >
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=kr.yurim.nemodemic"
              rel="noreferrer"
              target="_blank"
            >
              Google Play
            </a>
          </div>
        </div>

        <div className="nemodemic-phone-stack" aria-label="Nemodemic screenshots">
          <figure className="nemodemic-phone nemodemic-phone--main">
            <Image
              src="/nemodemic/ingame.png"
              alt="Nemodemic gameplay grid with virus spread and direction controls"
              width={414}
              height={874}
              priority
            />
          </figure>
          <figure className="nemodemic-phone nemodemic-phone--back">
            <Image
              src="/nemodemic/levels.png"
              alt="Nemodemic level selection and progress screen"
              width={414}
              height={874}
            />
          </figure>
        </div>
      </section>

      <section className="nemodemic-showcase" aria-label="Game screenshots">
        {screenshots.map((screenshot) => (
          <figure className="nemodemic-shot" key={screenshot.src}>
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={414}
              height={874}
            />
            <figcaption>{screenshot.label}</figcaption>
          </figure>
        ))}
      </section>

      <section className="nemodemic-features" aria-label="Game features">
        {featureCards.map((feature) => (
          <article className="nemodemic-feature" key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </article>
        ))}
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
