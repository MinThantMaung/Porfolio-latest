import { cn } from "@/lib/utils";
import type { BlogFilter } from "../types/blog";

const categories: BlogFilter[] = [
  "All posts",
  "Engineering",
  "Learning",
  "Journal",
  "Life",
];

type BlogFiltersProps = {
  value: BlogFilter;
  onChange: (value: BlogFilter) => void;
};

export default function BlogFilters({ value, onChange }: BlogFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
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
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
              : "border-zinc-800 bg-[#141517] text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
