export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  status: "Public release" | "Limited release" | "Private context";
  role: string;
  note: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "nemodemic",
    name: "Nemodemic",
    eyebrow: "Mobile game / shipped",
    description:
      "A turn-based mobile puzzle where each move changes the infection map. Built and shipped for iOS and Android.",
    status: "Public release",
    role: "Design · Unity · Release",
    note: "Directional virus spread, vaccine routing, level progress, and short-session mobile play.",
    href: "/nemodemic",
  },
];
