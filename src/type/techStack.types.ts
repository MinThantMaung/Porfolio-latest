import type { IconType } from "react-icons";

type Technology = {
  name: string;
  icon: IconType;
  color: string;
};

export type TechnologyGroup = {
  category: string;
  technologies: Technology[];
};