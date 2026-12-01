import { useState } from "react";
import { useTranslation } from "react-i18next";

import BlogSearch from "../components/BlogSearch";
import BlogFilters from "../components/BlogFilters";
import BlogList from "../components/BlogList";

import type { BlogFilter } from "../types/blog";
import { posts } from "../data/posts";

export default function Blog() {
  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState<BlogFilter>("All posts");

  const query = search.trim().toLowerCase();

  const filteredPosts = posts
    .filter((post) => {
      const { en, my } = post.translations;

      const searchableText = [
        en.title,
        en.description,
        my?.title,
        my?.description,
        ...post.tags,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);

      const matchesCategory =
        category === "All posts" ||
        post.tags.includes(category);

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="mx-auto max-w-5xl px-5">
      {/* Header */}
      <header className="mb-6 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          {t("blog.title")}
        </h1>

        <p className="leading-relaxed text-muted-foreground">
          {t("blog.description")}
        </p>
      </header>

      {/* Search and filters */}
      <div className="mb-8 space-y-5">
        <BlogSearch
          value={search}
          onChange={setSearch}
        />

        <BlogFilters
          value={category}
          onChange={setCategory}
        />
      </div>

      {/* Articles */}
      <BlogList posts={filteredPosts} />
    </main>
  );
}