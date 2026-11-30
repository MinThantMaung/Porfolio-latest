import type { BlogPostDetail } from "../types/blog";
import jsContent from "../contents/understanding-javascript.md?raw";

export const posts: BlogPostDetail[] = [
  {
    id: 1,
    slug: "understanding-javascript",
    title: "JavaScript Beyond the Basics: My Learning Journey",
    description:
      "Revisiting JavaScript fundamentals, challenging what I already know, and documenting my journey toward becoming a better software engineer.",
    category: "Learning",
    cover: "JS",
    publishedAt: "2026-12-01",
    readingTime: 15,
    tags: [
      "JavaScript",
      "Fundamentals",
      "Interview Preparation",
      "Learning Journey",
    ],
    content: jsContent,
  },
];
