import { CalendarDays, Clock3 } from "lucide-react";
import type { BlogPostDetail } from "../types/blog";

type BlogArticleHeaderProps = {
  post: BlogPostDetail;
};

export default function BlogArticleHeader({ post }: BlogArticleHeaderProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.publishedAt));

  return (
    <header className="space-y-5">
      <span className="text-sm font-medium text-emerald-400">
        {post.category}
      </span>

      <h1 className="text-3xl font-bold tracking-tight text-zinc-100 md:text-4xl lg:text-5xl">
        {post.title}
      </h1>

      <p className="text-base leading-relaxed text-zinc-400 md:text-lg">
        {post.description}
      </p>

      <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4" />

          <time dateTime={post.publishedAt}>{formattedDate}</time>
        </div>

        <div className="flex items-center gap-2">
          <Clock3 className="size-4" />
          <span>{post.readingTime} min read</span>
        </div>
      </div>

      {/* Article cover */}
      <div className="flex aspect-21/9 items-center justify-center rounded-xl border border-emerald-500/20 bg-[#10231f]">
        <span className="text-4xl font-semibold text-emerald-400 md:text-5xl">
          {post.cover}
        </span>
      </div>
    </header>
  );
}
