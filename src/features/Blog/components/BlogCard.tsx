import { Link } from "react-router";
import type { BlogPost } from "../types/blog";

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.publishedAt));

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col gap-5 border-b
      border-zinc-800 py-6
      sm:flex-row sm:items-center"
    >
      {/* Cover */}
      <div
        className="flex aspect-video w-full shrink-0
        items-center justify-center rounded-xl border
        border-emerald-500/20 bg-[#10231f]
        transition-colors duration-300
        group-hover:border-emerald-500/40
        group-hover:bg-[#142e26]
        sm:w-56"
      >
        <span className="text-3xl font-semibold text-emerald-400">
          {post.cover}
        </span>
      </div>

      {/* Article content */}
      <div className="min-w-0 flex-1 space-y-2">
        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-emerald-400">{post.category}</span>

          <span className="text-zinc-600">·</span>

          <time dateTime={post.publishedAt} className="text-zinc-400">
            {formattedDate}
          </time>

          <span className="text-zinc-600">·</span>

          <span className="text-zinc-400">{post.readingTime} min read</span>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-semibold tracking-tight
          text-zinc-100 transition-colors duration-200
          group-hover:text-emerald-400"
        >
          {post.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-zinc-400">
          {post.description}
        </p>
      </div>
    </Link>
  );
}
