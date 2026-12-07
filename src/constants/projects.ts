import type { Project } from "@/type/project.types";

export const projects: Project[] = [
  {
    id: "food-recipe",
    title: "Food Recipe Platform",
    subtitle: "Full-Stack Web Application",
    description:
      "A full-stack recipe discovery application featuring secure authentication, advanced filtering, saved recipes, and user reviews. Built with a focus on performance, scalability, and maintainable architecture.",
    year: "2026",
    status: "in-progress",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "AWS S3",
    ],
    highlights: [
      "Implemented JWT authentication with refresh tokens and Google OAuth.",
      "Built recipe searching, filtering, sorting, and cursor-based pagination.",
      "Integrated Redis caching to improve API performance.",
      "Implemented image storage using AWS S3 and CloudFront.",
    ],
    caseStudy: {
      title: "Designing the recipe search",
      description:
        "I built the recipe search with filters, sorting, and cursor-based pagination. A numbered list would make it easy to jump straight to page five. I chose cursors because the main browsing flow is moving through one set of results at a time. The API returns a batch of recipes and a cursor for the next batch, so the interface can load more results without requesting the whole list.",
      screenshot: {
        src: "/images/recipe-project.webp",
        alt: "Everyday Flavours recipe discovery interface",
        width: 2048,
        height: 1156,
      },
    },
    demoUrl: "https://everyday-flavours.vercel.app/",
    githubUrl: "https://github.com/MinThantMaung/Food-recipe",
    featured: true,
  },
  {
    id: "budget-management",
    title: "Budget Management System",
    subtitle: "Enterprise Internal Application",
    description:
      "An internal enterprise application designed to streamline department budget planning, financial data imports, approvals, and reporting. Contributing to technical architecture, frontend development, and team coordination.",
    year: "2026",
    status: "in-progress",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
    ],
    highlights: [
      "Led technical design and frontend architecture for an internal budget management application.",
      "Designed reusable React components and structured application workflows.",
      "Implemented or designed role-based access controls for administrators and department managers.",
      "Coordinated technical decisions and supported developers through code reviews and guidance.",
    ],
    caseStudy: {
      title: "My role in the budget approval workflow",
      description:
        "I helped design how department managers and administrators use the budget approval workflow. I worked on the role-based access design and reusable React components for the workflow screens. This gave the team a shared UI foundation while keeping each role’s permissions distinct.",
    },
    isPrivate: true,
    featured: true,
  },
  {
    id: "myanmar-postal-code",
    title: "Myanmar Postal Code",
    subtitle: "Postal Code API & Lookup Platform",
    description:
      "A web application and API that provides free access to Myanmar postal code information. Users can browse postal codes by region, search for specific locations, and explore geographic data in both English and Myanmar. The platform also provides API documentation for developers who want to integrate postal code information into their applications.",
    year: "2024",
    status: "completed",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "TanStack Query",
      "TanStack Table",
      "Axios",
    ],
    highlights: [
      "Developed a postal code lookup interface with region-based selection and filtering.",
      "Implemented bilingual data presentation supporting English and Myanmar.",
      "Built searchable, paginated data tables using TanStack Table.",
      "Provided API endpoints and documentation for accessing Myanmar postal code data.",
      "Deployed the application on Vercel.",
    ],
    githubUrl: "https://github.com/nainglinthant111/Postal-Code-Myanmar-org/",
    demoUrl: "https://postalcode-myanmar.vercel.app/",
    featured: true,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    subtitle: "Personal Website",
    description:
      "A personal website showcasing my engineering journey, technical expertise, and selected projects through a minimalist, typography-focused design.",
    year: "2026",
    status: "in-progress",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
    ],
    highlights: [
      "Designed a minimalist, typography-focused interface.",
      "Built a responsive multi-page layout using React Router.",
      "Organized portfolio content with reusable components and typed constants.",
    ],
    githubUrl: "https://github.com/MinThantMaung/Porfolio-latest",
    featured: false,
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured,
);
