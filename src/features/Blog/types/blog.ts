export type BlogCategory =
  | "Engineering"
  | "Learning"
  | "Journal"
  | "Life";

export type BlogFilter = "All posts" | BlogCategory;

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  cover: string;
  publishedAt: string;
  readingTime: number;
};

export type BlogPostDetail = BlogPost & {
  content: string;
  tags: string[];
};