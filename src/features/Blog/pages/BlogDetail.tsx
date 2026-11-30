import { Link, useParams } from "react-router";
import { ArrowLeft, FileText } from "lucide-react";

import BlogArticleHeader from "../components/BlogArticleHeader";
import BlogArticleContent from "../components/BlogArticleContent";
import BlogArticleFooter from "../components/BlogArticleFooter";

import { posts } from "../data/posts";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();

  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-5 py-24 text-center">
        <FileText className="size-10 text-zinc-500" />

        <h1 className="text-2xl font-semibold text-zinc-100">
          Article not found
        </h1>

        <p className="text-sm text-zinc-400">
          This article may have been removed or does not exist.
        </p>

        <Link to="/blog" className="text-sm text-emerald-400 hover:underline">
          Back to blog
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5">
      <Link
        to="/blog"
        className="mb-10 inline-flex items-center gap-2
        text-sm text-zinc-400 transition-colors
        hover:text-emerald-400"
      >
        <ArrowLeft className="size-4" />
        Back to blog
      </Link>

      <article className="space-y-10">
        <BlogArticleHeader post={post} />

        <BlogArticleContent content={post.content} />

        <BlogArticleFooter tags={post.tags} />
      </article>
    </main>
  );
}
