import { useState } from "react";

import BlogSearch from "../components/BlogSearch";
import BlogFilters from "../components/BlogFilters";
import BlogList from "../components/BlogList";

import { posts } from "../data/posts";
import type { BlogFilter } from "../types/blog";

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<BlogFilter>("All posts");

  const query = search.trim().toLowerCase();

  const filteredPosts = posts
    .filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query);

      const matchesCategory =
        category === "All posts" || post.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <main className="mx-auto max-w-5xl px-5">
      {/* Header */}
      <header className="mb-6 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Blog</h1>

        <p className="leading-relaxed text-muted-foreground">
          Thoughts on software engineering, things I'm learning, and life along
          the way.
        </p>
      </header>

      {/* Search and filters */}
      <div className="mb-8 space-y-5">
        <BlogSearch value={search} onChange={setSearch} />

        <BlogFilters value={category} onChange={setCategory} />
      </div>

      {/* Articles */}
      <BlogList posts={filteredPosts} />
    </main>
  );
}
