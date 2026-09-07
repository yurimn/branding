export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  period?: string;
  featured?: boolean;
  logo?: {
    alt: string;
    height: number;
    src: string;
    width: number;
  };
  status:
    "Public release" | "Limited release" | "Private context" | "Completed";
  role: string;
  stack?: string;
  note: string;
  href?: string;
  referenceHref?: string;
  referenceLabel?: string;
  storeHref?: string;
  preview?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    slug: "nemodemic",
    name: "Nemodemic",
    eyebrow: "Mobile game / shipped",
    period: "2026.02 - 현재",
    description:
      "한 번 움직일 때마다 퍼지는 바이러스를 피해 탈출하는 턴제 모바일 퍼즐 게임입니다. iOS와 Android로 출시했습니다.",
    featured: true,
    logo: {
      src: "/nemodemic/green-mini.png",
      alt: "Nemodemic",
      width: 56,
      height: 56,
    },
    status: "Public release",
    role: "개발",
    stack: "Unity",
    note: "바이러스의 확산 방향과 백신을 고려한 경로 탐색, 단계별 퍼즐 진행.",
    href: "/nemodemic",
    referenceHref: "https://github.com/yurimn/nemodemic-game",
  },
  {
    slug: "flutter-study",
    name: "Flutter Study",
    logo: {
      src: "/projects/flutter.svg",
      alt: "Flutter 로고",
      width: 52,
      height: 52,
    },
    eyebrow: "GDSC / Teaching",
    period: "2023.10 - 2023.11",
    description:
      "고려대학교 GDSC 주니어 23명을 대상으로 Flutter 강의를 진행했습니다. 5주 분량의 강의 자료와 실습 내용을 직접 제작해 공개했습니다.",
    status: "Completed",
    role: "강의 제작 · 강의 진행",
    note: "Flutter · Dart",
    referenceHref: "https://github.com/yurimn/flutter-study",
  },
  {
    slug: "kuku-train",
    name: "KUKU train",
    logo: {
      src: "/projects/kuku-train.png",
      alt: "KUKU train 로고",
      width: 331,
      height: 331,
    },
    eyebrow: "Web app / Frontend",
    period: "2023.07 - 2023.08",
    description:
      "2023 고연전에서 학과별 예약 주점과 화장실, 응원단 위치를 찾는 지도 웹앱을 개발했습니다. 웹·모바일에서 사용하고 설치할 수 있는 PWA로 제작했습니다.",
    status: "Completed",
    role: "프론트엔드 개발",
    note: "React · TypeScript · PWA",
    referenceHref: "https://github.com/kuku-train",
  },
  {
    slug: "shoulder-to-shoulder",
    name: "어깨동무",
    logo: {
      src: "/projects/together.webp",
      alt: "어깨동무 앱 아이콘",
      width: 240,
      height: 240,
    },
    eyebrow: "Mobile app / Shipped",
    period: "2023.03 - 2023.06",
    description:
      "결식 우려 아동이 주변 급식카드 가맹점과 선한영향력 가게를 찾도록 돕는 앱입니다. 공공데이터와 카카오맵을 연동하고, 카드 이용내역과 로그인 화면을 구현해 플레이스토어에 배포했습니다.",
    status: "Public release",
    role: "기획 · 프론트엔드 개발",
    note: "Flutter · Dart · Kakao Maps",
    referenceHref: "https://github.com/SeoulOpendataContest",
    storeHref:
      "https://play.google.com/store/apps/details?id=com.dungsil.together&hl=ko",
  },
  {
    slug: "matkor-contest",
    name: "백준 대회 출제",
    logo: {
      src: "/projects/problem-setting.svg",
      alt: "문제 출제를 나타내는 코드 문서 아이콘",
      width: 32,
      height: 32,
    },
    eyebrow: "MatKor / Problem Setting",
    period: "2022.10 - 2023.02",
    description:
      "고려대학교 MatKor Cup에서 ‘재우의 F를 막아라’ 문제를 출제하고, 다른 대회 문제의 검수를 담당했습니다.",
    status: "Completed",
    role: "문제 출제 · 검수",
    note: "C++ · 알고리즘",
    referenceHref: "https://www.acmicpc.net/category/detail/3466",
    referenceLabel: "대회 문제 보기",
  },
];
