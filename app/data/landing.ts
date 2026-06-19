import type { LandingHeroContent } from "../components/LandingHero";
import type { StoryPanelAlign } from "../components/StoryPanel";

export const landingHero: LandingHeroContent = {
  eyebrow: "Yurim Lee / Maker",
  title: "You Were Already Enough",
  lede:
    "너는 그때도 충분히 좋은 사람이었어. I make things people willingly stay with, and I try not to forget what I love.",
  cta: {
    href: "/projects",
    label: "Keep looking around",
  },
  whisper: "Sea = Possibility / Sunlight = Ideas / Yoonseul = Experience",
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
      "개발은 내가 사용하는 도구 중 하나일 뿐이다. 나는 사람들이 기꺼이 시간을 써주고, 머물고 싶어지는 것을 만들고 싶다.",
  },
  {
    kind: "copy",
    id: "stay",
    eyebrow: "Stay",
    title: "I do not want to steal attention.",
    align: "right",
    copy:
      "내가 좋아하는 대부분의 것들은 결국 머무름으로 이어진다. 좋은 것은 붙잡지 않아도 다시 보게 만든다.",
  },
  {
    kind: "statement",
    id: "beauty",
    eyebrow: "Beauty",
    title: "A strong beauty, gentle enough to stay with.",
    align: "wide",
    statement:
      "아름다움은 처음 마주한 순간 행복하고, 그 행복이 조금 더 오래 지속되길 바라게 만드는 것이다.",
    copy:
      "윤슬은 강렬한 아름다움이 오래 머물 수 있게 된 상태다. Sunlight is too strong to stare at directly. Reflected on water, it becomes something you can stay with.",
  },
  {
    kind: "lines",
    id: "curiosity",
    eyebrow: "Curiosity",
    title: "I like discovery more than explanation.",
    align: "left",
    lines: [
      "설명보다 발견을 좋아한다.",
      "정답보다 과정을 공유한다.",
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
      "최근에는 네모데믹이라는 게임을 만들었고, 스토어 배포까지 마쳤다. 지금은 이곳에 프로젝트를 과시하듯 놓기보다, 내가 무엇을 좋아하고 어떻게 만드는 사람인지 천천히 보여주고 싶다.",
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
