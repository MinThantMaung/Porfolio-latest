import { cn } from "@/lib/utils";

import { posts } from "../data/posts";
import type { BlogFilter } from "../types/blog";

const categories: BlogFilter[] = [
  "All posts",
  ...new Set(posts.flatMap((post) => post.tags)),
];

type BlogFiltersProps = {
  value: BlogFilter;
  onChange: (value: BlogFilter) => void;
};

export default function BlogFilters({
  value,
  onChange,
}: BlogFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter articles"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={value === category}
          onClick={() => onChange(category)}
          className={cn(
            "cursor-pointer rounded-lg border px-3.5 py-1.5",
            "text-sm font-normal transition-colors duration-200",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-emerald-500/30",
            value === category
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-400"
              : "border-zinc-300 dark:border-zinc-800 bg-surface text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-100",
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}