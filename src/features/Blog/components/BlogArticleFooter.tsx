import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

type BlogArticleFooterProps = {
  tags: string[];
};

export default function BlogArticleFooter({ tags }: BlogArticleFooterProps) {
  return (
    <footer className="space-y-8 border-t border-zinc-800 pt-8">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-zinc-800
            bg-[#141517] px-3 py-1.5 text-xs text-zinc-400"
          >
            #{tag}
          </span>
        ))}
      </div>

      <Link
        to="/writing"
        className="inline-flex items-center gap-2
        text-sm text-zinc-400 transition-colors
        hover:text-emerald-400"
      >
        <ArrowLeft className="size-4" />
        Back to writing
      </Link>
    </footer>
  );
}
