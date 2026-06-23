export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  status: "public" | "limited" | "private context";
  role: string;
  note: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "nemodemic",
    name: "Nemodemic",
    eyebrow: "Game / shipped",
    description:
      "A recently shipped game project. The project list design is intentionally temporary until the whole site direction settles.",
    status: "public",
    role: "Maker",
    note: "A personal game project shipped to the store.",
    href: "https://github.com/yurimn/nemodemic-game",
  },
];
