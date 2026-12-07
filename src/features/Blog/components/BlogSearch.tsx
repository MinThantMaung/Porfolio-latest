import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";

type BlogSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function BlogSearch({
  value,
  onChange,
}: BlogSearchProps) {
  const { t } = useTranslation();

  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2
        size-4 -translate-y-1/2 text-zinc-600 dark:text-zinc-400"
      />

      <Input
        type="text"
        aria-label={t("blog.search.label")}
        placeholder={t("blog.search.placeholder")}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-lg border-zinc-300 dark:border-zinc-800
        bg-surface pl-11 pr-10 text-zinc-950 dark:text-zinc-100
        placeholder:text-zinc-600 dark:placeholder:text-zinc-400
        transition-colors duration-200
        hover:border-zinc-400 dark:hover:border-zinc-700
        focus-visible:border-emerald-500/50
        focus-visible:ring-2
        focus-visible:ring-emerald-500/10"
      />

      {value && (
        <button
          type="button"
          aria-label={t("blog.search.clear")}
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2
          -translate-y-1/2 cursor-pointer
          text-zinc-600 dark:text-zinc-400 transition-colors
          hover:text-zinc-950 dark:hover:text-zinc-100"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}