export type Technology = {
  name: string;
  description?: string;
  url?: string;
};

export type TechCategory = {
  id: string;
  title: string;
  description: string;
  technologies: Technology[];
};