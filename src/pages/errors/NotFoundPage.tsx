import { Link } from "react-router";
import { ArrowLeft, BookOpen } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorLayout from "./ErrorLayout";

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <ErrorLayout
      code={404}
      label="Page not found"
      title={t("errors.notFound.title")}
      description={t("errors.notFound.description")}
    >
      <Link
        to="/"
        className="inline-flex items-center gap-2
        rounded-lg bg-emerald-500 px-4 py-2.5
        text-sm font-medium text-zinc-950
        transition-colors hover:bg-emerald-400"
      >
        <ArrowLeft className="size-4" />
        {t("errors.backHome")}
      </Link>

      <Link
        to="/blog"
        className="inline-flex cursor-pointer items-center gap-2
rounded-lg border border-zinc-300 dark:border-zinc-800 bg-surface
px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300
transition-colors hover:border-zinc-400 dark:hover:border-zinc-700
hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-100
focus-visible:outline-none
focus-visible:ring-2 focus-visible:ring-emerald-500/40"
      >
        <BookOpen className="size-4" />
        {t("errors.exploreBlog")}
      </Link>
    </ErrorLayout>
  );
}
