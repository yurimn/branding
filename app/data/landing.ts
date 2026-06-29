import type { LandingHeroContent } from "../components/LandingHero";
import type { StoryPanelAlign } from "../components/StoryPanel";

export const landingHero: LandingHeroContent = {
  eyebrow: "이유림 / Product Developer",
  title: "상상한 것을\n제품으로\n끝까지 만든다",
  lede:
    "문제의 구조를 읽고, 빠르게 만들고, 실제 사용자 앞에서 안정적으로 운영하는 일을 좋아합니다. 웹과 앱, 실시간 기능, AI 워크플로우를 넘나들며 사람들이 머무는 경험을 설계합니다.",
  cta: {
    href: "/projects",
    label: "작업물 보러가기",
  },
  whisper: "DARE TO MAKE / SHIP TO LEARN / STAY WITH USERS",
};

export type LandingStorySection =
  | {
      kind: "copy";
      id: string;
      eyebrow: string;
      title: string;
      align: StoryPanelAlign;
      copy: string;
      link?: {
        href: string;
        label: string;
      };
    }
  | {
      kind: "statement";
      id: string;
      eyebrow: string;
      title: string;
      align: StoryPanelAlign;
      statement: string;
      copy: string;
    }
  | {
      kind: "lines";
      id: string;
      eyebrow: string;
      title: string;
      align: StoryPanelAlign;
      lines: string[];
    }
  | {
      kind: "closing";
      id: string;
      eyebrow: string;
      title: string;
      align: StoryPanelAlign;
      copy: string;
      cta: {
        href: string;
        label: string;
      };
    };

export const landingStory: LandingStorySection[] = [
  {
    kind: "copy",
    id: "identity",
    eyebrow: "Identity",
    title: "I am a maker.",
    align: "left",
    copy:
      "Development is one of the tools I use. What I really want to make is something people willingly spend time with, and something they want to stay inside a little longer.",
  },
  {
    kind: "copy",
    id: "stay",
    eyebrow: "Stay",
    title: "I do not want to steal attention.",
    align: "right",
    copy:
      "Most of the things I love eventually lead to staying. Good things do not need to hold people down. They quietly make people want to come back.",
  },
  {
    kind: "statement",
    id: "beauty",
    eyebrow: "Beauty",
    title: "A strong beauty, gentle enough to stay with.",
    align: "wide",
    statement:
      "Beauty is the happiness of first contact, and the wish for that happiness to last a little longer.",
    copy:
      "Yoonseul is what happens when intense beauty becomes gentle enough to stay with. Sunlight is too strong to stare at directly. Reflected on water, it becomes something you can stay with.",
  },
  {
    kind: "lines",
    id: "curiosity",
    eyebrow: "Curiosity",
    title: "I like discovery more than explanation.",
    align: "left",
    lines: [
      "I prefer discovery to explanation.",
      "I prefer sharing the process to presenting a perfect answer.",
      "People notice the light first. They discover the depth later.",
    ],
  },
  {
    kind: "copy",
    id: "making",
    eyebrow: "Making",
    title: "I make because I want people to stay.",
    align: "right",
    copy:
      "Recently I made a game called Nemodemic and shipped it to the store. For now, I want this place to show what I love and how I make things before it starts displaying projects too loudly.",
    link: {
      href: "/projects",
      label: "See the project list",
    },
  },
  {
    kind: "closing",
    id: "closing-title",
    eyebrow: "Keep looking around",
    title: "The rest can be found slowly.",
    align: "closing",
    copy:
      "Side projects, public work, and resume-like details can live one layer deeper, where people who are already curious can keep going.",
    cta: {
      href: "/projects",
      label: "Keep looking around",
    },
  },
];
