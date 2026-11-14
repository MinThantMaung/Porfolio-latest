import type { Project } from "@/type/project.types";
import { Search, Database, Cloud } from "lucide-react";


export const projects: Project[] = [
  {
    id: 1,
    category: "Personal full-stack project",
    title: "Recipe discovery platform",
    description:
      "Discover recipes, save favorites, and share reviews.",
    image: "/images/recipe-project.webp",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
    ],
    demoUrl: "https://everyday-flavours.vercel.app/",
    sourceUrl: "https://github.com/MinThantMaung/Food-recipe",
    features: [
      {
        title: "Experience",
        description:
          "Search, filters, saved recipes, and reviews.",
        icon: Search,
      },
      {
        title: "Backend",
        description:
          "Authentication, REST APIs, and relational data.",
        icon: Database,
      },
      {
        title: "Infrastructure",
        description:
          "Redis caching, S3 images, and CloudFront delivery.",
        footer: "Vercel · Render · Neon",
        icon: Cloud,
      },
    ],
  },
];
