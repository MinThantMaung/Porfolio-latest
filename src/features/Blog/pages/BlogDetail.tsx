import { Link, useParams, useSearchParams } from "react-router";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";

import { posts } from "../data/posts";
import type { BlogLanguage } from "../types/blog";
import BlogLanguageSwitcher from "@/components/BlogLanguageSwitcher";

export default function BlogDetail() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="mb-3 text-2xl font-bold">Article not found</h1>

        <p className="mb-6 text-muted-foreground">
          The article you are looking for does not exist.
        </p>

        <Link to="/blog" className="text-sm text-emerald-500 hover:underline">
          Back to blog
        </Link>
      </main>
    );
  }

  const language: BlogLanguage =
    searchParams.get("lang") === "my" && post.translations.my ? "my" : "en";

  const article = post.translations[language] ?? post.translations.en;

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.date));

  const readingTime = Math.max(
    1,
    Math.ceil(post.translations.en.content.trim().split(/\s+/).length / 200),
  );

  const handleLanguageChange = (value: BlogLanguage) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("lang", value);
      return next;
    });
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-20">
      {/* Back navigation */}
      <Link
        to="/blog"
        className="mb-8 inline-flex items-center gap-2 text-sm
        text-zinc-500 transition-colors hover:text-emerald-500
        dark:text-zinc-400 dark:hover:text-emerald-400"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to blog
      </Link>

      <article lang={language}>
        {/* Header */}
        <header className="mb-10 border-b border-zinc-800 pb-8">
          {/* Tags */}
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-emerald-500/20
        bg-emerald-500/10 px-2.5 py-1 text-xs
        font-medium text-emerald-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="mb-4 text-3xl font-bold leading-tight
    tracking-tight text-zinc-100 sm:text-4xl"
          >
            {article.title}
          </h1>

          {/* Description */}
          <p className="mb-6 text-base leading-relaxed text-zinc-400">
            {article.description}
          </p>

          {/* Metadata and language */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
              <div className="flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden="true" />

                <time dateTime={post.date}>{formattedDate}</time>
              </div>

              <div className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />

                <span>{readingTime} min read</span>
              </div>
            </div>

            {post.translations.my && (
              <BlogLanguageSwitcher
                language={language}
                onChange={handleLanguageChange}
              />
            )}
          </div>
        </header>

        {/* Article content */}
        <div
          className="blog-content prose prose-invert prose-zinc
  max-w-none
  prose-headings:font-semibold
  prose-headings:tracking-tight
  prose-headings:text-zinc-100
  prose-p:text-zinc-300
  prose-p:leading-[1.85]
  prose-h2:mt-12 prose-h2:mb-5
  prose-h3:mt-8 prose-h3:mb-4
  prose-strong:text-zinc-100
  prose-li:text-zinc-300
  prose-a:text-emerald-400
  prose-pre:rounded-xl
  prose-img:rounded-xl"
        >
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
