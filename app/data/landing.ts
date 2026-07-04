import type { LandingHeroContent } from "../components/LandingHero";
import type { StoryPanelAlign } from "../components/StoryPanel";

export const landingHero: LandingHeroContent = {
  eyebrow: "Yurim Lee / Product Developer",
  title: "Build fast.\nShip real.\nStay curious.",
  lede:
    "I design product systems across web, mobile, AI workflows, and live operations. Details stay in Korean below because the work happened close to real users, teams, and launches.",
  cta: {
    href: "/projects",
    label: "View work",
  },
  whisper: "PRODUCT SYSTEMS / WEB + MOBILE / AI-NATIVE WORKFLOW",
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
