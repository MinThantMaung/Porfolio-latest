import { useTranslation } from "react-i18next";

type LanguageSwitcherProps = {
  onLanguageChange?: () => void;
};

const languages = [
  { code: "en", label: "EN" },
  { code: "ja", label: "JP" },
] as const;

export default function LanguageSwitcher({
  onLanguageChange,
}: LanguageSwitcherProps) {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? "en";
  const isJapanese = currentLanguage === "ja";

  const handleChange = (language: string) => {
    void i18n.changeLanguage(language);
    onLanguageChange?.();
  };

  return (
    <div
      role="group"
      aria-label="Select language"
      className="relative inline-grid grid-cols-2 rounded-lg border border-zinc-300/80 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-900/50 p-0.75"
    >
      {/* Sliding active indicator */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute
          inset-y-0.75 left-0.75
          w-[calc((100%-6px)/2)]
          rounded-md bg-white/80 dark:bg-zinc-700/80 shadow-sm
          transition-transform duration-300
          motion-reduce:transition-none
          ${isJapanese ? "translate-x-full" : "translate-x-0"}
        `}
      />

      {languages.map(({ code, label }) => {
        const isActive = currentLanguage === code;

        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            onClick={() => handleChange(code)}
            className={`
              relative z-10 min-w-10 cursor-pointer
              rounded-md px-2.5 py-1.5
              text-xs font-medium
              transition-colors duration-200
              ${
                isActive
                  ? "text-zinc-950 dark:text-zinc-100"
                  : "text-zinc-600 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              }
            `}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}