import type { LucideIcon } from "lucide-react";

export type ProjectFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
  footer?: string;
};

export type Project = {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl: string;
  sourceUrl: string;
  features: ProjectFeature[];
};
