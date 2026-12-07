import { ArrowUpRight, Code2 } from "lucide-react";
import { techStack, currentlyLearning } from "@/constants/techStack";
import { useTranslation } from "react-i18next";

export default function Stack() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto w-full max-w-2xl space-y-12 pb-16">
      {/* Header */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Code2 className="size-6 text-zinc-700 dark:text-zinc-300" />

          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            {t("stack.title")}
          </h1>
        </div>

        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
          {t("stack.description")}
        </p>
      </section>

      {/* Technology categories */}
      <div className="space-y-10">
        {techStack.map((category) => (
          <section key={category.id} className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
                {t(`stack.categories.${category.id}.title`, {
                  defaultValue: category.title,
                })}
              </h2>

              <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {t(`stack.categories.${category.id}.description`, {
                  defaultValue: category.description,
                })}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.technologies.map((tech) =>
                tech.url ? (
                  <a
                    key={tech.name}
                    href={tech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 transition-colors hover:border-zinc-500 dark:hover:border-zinc-600 hover:text-emerald-800 dark:hover:text-emerald-400"
                  >
                    {tech.name}

                    <ArrowUpRight className="size-3 text-zinc-700 dark:text-zinc-300 transition-colors group-hover:text-emerald-800 dark:group-hover:text-emerald-400" />
                  </a>
                ) : (
                  <span
                    key={tech.name}
                    className="rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    {tech.name}
                  </span>
                ),
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Currently learning */}
      <section className="space-y-4 border-t border-zinc-300/60 dark:border-zinc-800/60 pt-8">
        <div className="space-y-2">
          <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
            {t("stack.exploring.title")}
          </h2>

          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
            {t("stack.exploring.description")}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {currentlyLearning.map((tech) => (
            <span
              key={tech.name}
              className="rounded-md border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 text-xs text-emerald-800 dark:text-emerald-300/80"
            >
              {tech.name}
            </span>
          ))}
        </div>
      </section>

      {/* Engineering approach */}
      <section className="space-y-4 border-t border-zinc-300/60 dark:border-zinc-800/60 pt-8">
        <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
          {t("stack.approach.title")}
        </h2>

        <div className="space-y-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
          <p>{t("stack.approach.paragraph1")}</p>

          <p>{t("stack.approach.paragraph2")}</p>
        </div>
      </section>
    </div>
  );
}
