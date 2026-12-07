import { FileText } from "lucide-react";

import BlogCard from "./BlogCard";
import type { BlogPost } from "../types/blog";

type BlogListProps = {
  posts: BlogPost[];
};

export default function BlogList({ posts }: BlogListProps) {
  if (!posts.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex size-14 items-center justify-center rounded-xl border border-zinc-300 dark:border-zinc-800 bg-surface">
          <FileText
            aria-hidden="true"
            className="size-6 text-zinc-600 dark:text-zinc-500"
          />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base font-medium text-zinc-950 dark:text-zinc-100">
            No articles found
          </h3>

          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Try a different search or category.
          </p>
        </div>
      </div>
    );
  }

  const groupedPosts = posts.reduce<Record<string, BlogPost[]>>(
    (groups, post) => {
      const year = post.date.slice(0, 4);

      (groups[year] ??= []).push(post);

      return groups;
    },
    {},
  );

  const years = Object.keys(groupedPosts).sort(
    (a, b) => Number(b) - Number(a),
  );

  return (
    <div className="space-y-10">
      {years.map((year) => (
        <section key={year}>
          <h2 className="text-xl font-semibold tracking-tight text-zinc-600 dark:text-zinc-400">
            {year}
          </h2>

          <div>
            {groupedPosts[year].map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}