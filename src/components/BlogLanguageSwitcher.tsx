import { cn } from "@/lib/utils";
import type { BlogLanguage } from "@/features/Blog/types/blog";

type BlogLanguageSwitcherProps = {
  language: BlogLanguage;
  onChange: (language: BlogLanguage) => void;
};

const languages = [
  { value: "en", label: "English" },
  { value: "my", label: "မြန်မာ" },
] as const;

export default function BlogLanguageSwitcher({
  language,
  onChange,
}: BlogLanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Article language"
      className="inline-flex items-center gap-1
      rounded-xl border border-zinc-300 dark:border-zinc-800
      bg-surface p-1"
    >
      {languages.map((item) => (
        <button
          key={item.value}
          type="button"
          lang={item.value}
          aria-pressed={language === item.value}
          onClick={() => onChange(item.value)}
          className={cn(
            "cursor-pointer rounded-lg border border-transparent",
            "px-4 py-1.5 text-sm font-medium",
            "transition-all duration-200",
            "focus-visible:outline-2 focus-visible:outline-emerald-400",
            language === item.value
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-800 dark:text-emerald-400"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}