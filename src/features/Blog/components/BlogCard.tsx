import { Link } from "react-router";
import { Languages } from "lucide-react";

import type { BlogPost } from "../types/blog";

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  const { en, my } = post.translations;

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.date));

  const readingTime = Math.max(
    1,
    Math.ceil(en.content.trim().split(/\s+/).length / 200),
  );

  const cover =
    post.tags[0] === "JavaScript" ? "JS" : post.tags[0] ?? "Blog";

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col gap-5 border-b
      border-zinc-300 dark:border-zinc-800 py-6
      sm:flex-row sm:items-center"
    >
      {/* Cover */}
      <div
        className="flex aspect-video w-full shrink-0
        items-center justify-center rounded-xl border
        border-emerald-500/20 bg-emerald-100 dark:bg-[#10231f]
        transition-colors duration-300
        group-hover:border-emerald-500/40
        group-hover:bg-emerald-200 dark:group-hover:bg-[#142e26]
        sm:w-56"
      >
        <span className="text-3xl font-semibold text-emerald-800 dark:text-emerald-400">
          {cover}
        </span>
      </div>

      {/* Article content */}
      <div className="min-w-0 flex-1 space-y-2">
        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {post.tags[0] && (
            <>
              <span className="font-medium text-emerald-800 dark:text-emerald-400">
                {post.tags[0]}
              </span>

              <span className="text-zinc-500 dark:text-zinc-600">·</span>
            </>
          )}

          <time
            dateTime={post.date}
            className="text-zinc-600 dark:text-zinc-400"
          >
            {formattedDate}
          </time>

          <span className="text-zinc-500 dark:text-zinc-600">·</span>

          <span className="text-zinc-600 dark:text-zinc-400">
            {readingTime} min read
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-semibold tracking-tight
          text-zinc-950 dark:text-zinc-100 transition-colors duration-200
          group-hover:text-emerald-800 dark:group-hover:text-emerald-400"
        >
          {en.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {en.description}
        </p>

        {/* Available languages */}
        <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-500">
          <Languages className="size-3.5" aria-hidden="true" />

          <span>
            {my ? "English / မြန်မာ" : "English"}
          </span>
        </div>
      </div>
    </Link>
  );
}