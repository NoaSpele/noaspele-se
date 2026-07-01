export type TechCategory = {
  category: string;
  items: string[];
};

export const techStack: TechCategory[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Rust"],
  },
  {
    category: "Frameworks",
    items: ["Next.js", "React", "Node.js", "Express"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "PostgreSQL", "Tailwind CSS"],
  },
];
