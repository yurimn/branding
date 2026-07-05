export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  featured?: boolean;
  logo?: {
    alt: string;
    height: number;
    src: string;
    width: number;
  };
  status: "Public release" | "Limited release" | "Private context";
  role: string;
  note: string;
  href?: string;
  referenceHref?: string;
};

export const projects: Project[] = [
  {
    slug: "nemodemic",
    name: "Nemodemic",
    eyebrow: "Mobile game / shipped",
    description:
      "A turn-based mobile puzzle where each move changes the infection map. Built and shipped for iOS and Android.",
    featured: true,
    logo: {
      src: "/nemodemic/green-mini.png",
      alt: "Nemodemic",
      width: 56,
      height: 56,
    },
    status: "Public release",
    role: "Design · Unity · Release",
    note: "Directional virus spread, vaccine routing, level progress, and short-session mobile play.",
    href: "/nemodemic",
    referenceHref: "https://github.com/yurimn/nemodemic-game",
  },
];
