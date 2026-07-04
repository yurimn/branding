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

const nemodemicPanel =
  "yds-glass-line rounded-sm transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)]";

export default function NemodemicPage() {
  return (
    <main className="yds-page-shell min-h-svh bg-[linear-gradient(180deg,rgba(238,246,238,0.58),rgba(220,237,234,0.3)_52%,rgba(248,250,249,0.9)),var(--color-canvas)] text-ink">
      <YoonseulBackground />
      <SiteNav staticPosition />

      <section
        className="yds-page-width relative z-[var(--z-content)] grid min-h-[calc(100svh-86px)] grid-cols-[minmax(0,0.95fr)_minmax(360px,0.78fr)] items-center gap-[80px] py-[72px] max-md:grid-cols-1 max-md:gap-[32px] max-md:pt-[72px] max-xs:pt-[56px] max-xs:pb-[44px]"
        aria-labelledby="nemodemic-title"
      >
        <div>
          <Image
            src="/nemodemic/logo.png"
            alt="Nemodemic escape from the reds"
            width={592}
            height={378}
            className="mb-[10px] w-[min(100%,430px)] drop-shadow-[0_20px_46px_rgba(89,126,55,0.12)] max-xs:w-[min(100%,330px)]"
            priority
          />
          <p className="yds-eyebrow text-[#4d741e] dark:text-sea-deep">
            Turn-based grid puzzle · iOS / Android
          </p>
          <h1
            id="nemodemic-title"
            className="mt-[16px] max-w-[760px] text-[clamp(2.1rem,4.5vw,3.5rem)] font-[560] leading-[1.1] text-ink"
          >
            Escape the reds before the virus owns the board.
          </h1>
          <p className="mt-[24px] max-w-[680px] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.72] text-ink-soft">
            네모데믹은 플레이어가 한 칸 움직일 때마다 바이러스가 퍼지는
            턴 기반 격자 퍼즐입니다. 감염 방향, 백신 위치, 출구까지의 경로를
            읽고 가장 효율적인 탈출 순서를 찾아야 합니다.
          </p>
          <div
            className="mt-[28px] flex flex-wrap gap-[12px]"
            aria-label="Download links"
          >
            <a
              className="inline-flex min-h-[46px] items-center rounded-pill border border-[#66af24]/60 bg-[#7ce82d] px-[18px] py-[12px] text-[0.95rem] font-[650] text-[#162114] no-underline shadow-[0_10px_28px_rgba(87,171,37,0.18)] transition-[border-color,background-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-y-[-2px] hover:bg-[#8df143] active:translate-y-px"
              href="https://apps.apple.com/kr/app/%EB%84%A4%EB%AA%A8%EB%8D%B0%EB%AF%B9/id6757725643"
              rel="noreferrer"
              target="_blank"
            >
              App Store
            </a>
            <a
              className="inline-flex min-h-[46px] items-center rounded-pill border border-[#66af24]/60 bg-[#7ce82d] px-[18px] py-[12px] text-[0.95rem] font-[650] text-[#162114] no-underline shadow-[0_10px_28px_rgba(87,171,37,0.18)] transition-[border-color,background-color,transform] duration-[160ms] ease-[var(--ease-yoonseul)] hover:translate-y-[-2px] hover:bg-[#8df143] active:translate-y-px"
              href="https://play.google.com/store/apps/details?id=kr.yurim.nemodemic"
              rel="noreferrer"
              target="_blank"
            >
              Google Play
            </a>
          </div>
        </div>

        <div
          className="relative min-h-[620px] max-md:min-h-[560px] max-xs:min-h-[472px]"
          aria-label="Nemodemic screenshots"
        >
          <figure className="absolute left-[18%] top-[4%] z-[2] w-[min(58%,290px)] rotate-[-3deg] overflow-hidden rounded-[34px] border-[10px] border-[#151d17] bg-[#151d17] shadow-[0_28px_70px_rgba(45,70,35,0.28)] max-xs:w-[min(76%,254px)]">
            <Image
              src="/nemodemic/ingame.png"
              alt="Nemodemic gameplay grid with virus spread and direction controls"
              width={414}
              height={874}
              priority
              className="block h-auto w-full rounded-[24px]"
            />
          </figure>
          <figure className="absolute right-[4%] top-[18%] z-[1] w-[min(50%,250px)] rotate-[7deg] overflow-hidden rounded-[30px] border-[9px] border-[#263022] bg-[#263022] opacity-80 shadow-[0_24px_58px_rgba(45,70,35,0.2)]">
            <Image
              src="/nemodemic/levels.png"
              alt="Nemodemic level selection and progress screen"
              width={414}
              height={874}
              className="block h-auto w-full rounded-[22px]"
            />
          </figure>
        </div>
      </section>

      <section
        className="yds-page-width relative z-[var(--z-content)] grid grid-cols-3 gap-[24px] py-[64px] max-md:grid-cols-1"
        aria-label="Game screenshots"
      >
        {screenshots.map((screenshot) => (
          <figure
            className={`${nemodemicPanel} overflow-hidden p-[14px]`}
            key={screenshot.src}
          >
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={414}
              height={874}
              className="block w-full rounded-sm"
            />
            <figcaption className="mt-[12px] font-mono text-[0.75rem] text-ink-muted">
              {screenshot.label}
            </figcaption>
          </figure>
        ))}
      </section>

      <section
        className="yds-page-width relative z-[var(--z-content)] grid grid-cols-3 gap-[20px] py-[64px] max-md:grid-cols-1"
        aria-label="Game features"
      >
        {featureCards.map((feature) => (
          <article className={`${nemodemicPanel} p-[24px]`} key={feature.title}>
            <h2 className="text-[clamp(1.35rem,2vw,1.75rem)] font-[560] leading-[1.15] text-ink">
              {feature.title}
            </h2>
            <p className="mt-[16px] leading-[1.65] text-ink-soft">
              {feature.body}
            </p>
          </article>
        ))}
      </section>

      <section
        className="yds-page-width relative z-[var(--z-content)] grid grid-cols-3 gap-[20px] py-[64px] pb-[128px] max-md:grid-cols-1 max-md:pb-[88px]"
        aria-label="Nemodemic links"
      >
        {nemodemicLinks.map((link) => (
          <a
            className={`${nemodemicPanel} grid min-h-[190px] gap-[16px] p-[24px] text-inherit no-underline hover:translate-y-[-3px] hover:border-[#66af24]/45 hover:bg-[#eef8e8]/45 dark:hover:bg-sea-glass/35 active:translate-y-px`}
            href={link.href}
            key={link.href}
            rel="noreferrer"
            target="_blank"
          >
            <span className="font-mono text-[0.76rem] font-[650] text-[#4d741e] dark:text-sea-deep">
              {link.label}
            </span>
            <strong className="max-w-[260px] text-[clamp(1.25rem,2vw,1.6rem)] font-[560] leading-[1.15] text-ink">
              {link.title}
            </strong>
            <p className="leading-[1.65] text-ink-soft">{link.description}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
