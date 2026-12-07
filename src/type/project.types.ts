export type ProjectStatus = "completed" | "in-progress";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  status: ProjectStatus;
  technologies: string[];
  highlights: string[];
  caseStudy?: {
    title: string;
    description: string;
    screenshot?: { src: string; alt: string; width: number; height: number };
  };
  githubUrl?: string;
  demoUrl?: string;
  isPrivate?: boolean;
  featured?: boolean;
}
