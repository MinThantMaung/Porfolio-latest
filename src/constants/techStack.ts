import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiKotlin,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiPostman,
  SiGit,
  SiVercel
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import type { TechnologyGroup } from "@/type/techStack.types";

export const technologyGroups: TechnologyGroup[] = [
  {
    category: "Front-end",
    technologies: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#111111" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    category: "Back-end",
    technologies: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#555555" },
      { name: "Java", icon: FaJava, color: "#E76F00" },
      { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
    ],
  },
  {
    category: "Databases",
    technologies: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    category: "Development tools",
    technologies: [
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Git", icon: SiGit, color: "#F05032" }
    ],
  },
  {
    category: "Cloud & deployment",
    technologies: [
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Vercel", icon: SiVercel, color: "#111111" },
    ],
  },
];

export const coreSkills = [
  "Responsive UI",
  "API integration",
  "Authentication",
  "Database design",
  "Testing",
];