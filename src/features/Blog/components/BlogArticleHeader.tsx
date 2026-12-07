import { CalendarDays, Clock3 } from "lucide-react";

import type { BlogLanguage, BlogPost } from "../types/blog";
import BlogLanguageSwitcher from "@/components/BlogLanguageSwitcher";

type BlogArticleHeaderProps = {
  post: BlogPost;
  language: BlogLanguage;
  onLanguageChange: (language: BlogLanguage) => void;
};

export default function BlogArticleHeader({
  post,
  language,
  onLanguageChange,
}: BlogArticleHeaderProps) {
  const article =
    post.translations[language] ?? post.translations.en;

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.date));

  const readingTime = Math.max(
    1,
    Math.ceil(
      post.translations.en.content.trim().split(/\s+/).length / 200,
    ),
  );

  return (
    <header className="mb-10 space-y-6 border-b border-zinc-300 dark:border-zinc-800 pb-8">
      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-emerald-500/20
            bg-emerald-500/10 px-2.5 py-1 text-xs
            font-medium text-emerald-800 dark:text-emerald-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Title */}
      <h1
        lang={language}
        className="text-3xl font-bold leading-tight
        tracking-tight text-zinc-950 dark:text-zinc-100 md:text-4xl"
      >
        {article.title}
      </h1>

      {/* Description */}
      <p
        lang={language}
        className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
      >
        {article.description}
      </p>

      {/* Metadata and language switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <CalendarDays
              className="size-4"
              aria-hidden="true"
            />

            <time dateTime={post.date}>
              {formattedDate}
            </time>
          </div>

          <div className="flex items-center gap-2">
            <Clock3
              className="size-4"
              aria-hidden="true"
            />

            <span>{readingTime} min read</span>
          </div>
        </div>

        {post.translations.my && (
          <BlogLanguageSwitcher
            language={language}
            onChange={onLanguageChange}
          />
        )}
      </div>
    </header>
  );
}