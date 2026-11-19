import type { TechCategory, Technology } from "@/type/techStack.types";

export const techStack: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "I enjoy building responsive, accessible, and interactive interfaces with modern web technologies.",
    technologies: [
      { name: "React", url: "https://react.dev" },
      { name: "TypeScript", url: "https://www.typescriptlang.org" },
      { name: "JavaScript", url: "https://www.javascript.com/" },
      { name: "HTML & CSS" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com" },
      { name: "shadcn/ui", url: "https://ui.shadcn.com/" },
      { name: "Zustand", url: "https://zustand.docs.pmnd.rs/" },
      { name: "TanStack Query", url: "https://tanstack.com/query/latest" },
      { name: "React Router" , url: "https://reactrouter.com/"},
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "I build RESTful APIs, authentication systems, and server-side application logic.",
    technologies: [
      { name: "Node.js", url: "https://nodejs.org" },
      { name: "Express.js", url: "https://expressjs.com/" },
      { name: "TypeScript" ,url: "https://www.typescriptlang.org/"},
      { name: "Prisma ORM" , url: "https://www.prisma.io/"},
      { name: "JWT Authentication", url:"https://www.jwt.io/"  },
      { name: "REST APIs" }
    ],
  },
  {
    id: "database",
    title: "Database & Caching",
    description:
      "I work with relational databases, data modeling, queries, and caching strategies.",
    technologies: [
      { name: "PostgreSQL", url: "https://www.postgresql.org/" },
      { name: "MySQL", url: "https://www.mysql.com/" },
      { name: "Microsoft SQL Server", url:"https://www.microsoft.com/en/sql-server" },
      { name: "Redis", url: "https://redis.io/" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    description:
      "I deploy and maintain applications using cloud platforms and hosting services.",
    technologies: [
      { name: "AWS S3", url: "https://aws.amazon.com/" },
      { name: "Amazon CloudFront", url: "https://aws.amazon.com/" },
      { name: "Vercel", url: "https://vercel.com/" },
      { name: "Render", url: "https://render.com/" },
      { name: "Neon", url: "https://neon.com/" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description:
      "The tools I use for version control, development, testing, and debugging.",
    technologies: [
      { name: "Git" , url: "https://git-scm.com/" },
      { name: "GitHub", url: "https://github.com/" },
      { name: "VS Code" , url: "https://code.visualstudio.com/"},
      { name: "Postman" , url: "https://www.postman.com/" },
      { name: "Vitest", url: "https://vitest.dev/" },
      { name: "Figma", url: "https://www.figma.com" },
    ],
  },
];

export const currentlyLearning: Technology[] = [
  { name: "Docker" },
  { name: "AWS" },
  { name: "Terraform" },
  { name: "System Design" },
  { name: "Automated Testing" },
];