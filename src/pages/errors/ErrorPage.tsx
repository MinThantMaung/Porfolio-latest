import { isRouteErrorResponse, useRouteError, Link } from "react-router";

import { ArrowLeft, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorLayout from "./ErrorLayout";
import NotFoundPage from "./NotFoundPage";

export default function ErrorPage() {
  const error = useRouteError();
  const { t } = useTranslation();

  const status = isRouteErrorResponse(error) ? error.status : 500;

  if (status === 404) {
    return <NotFoundPage />;
  }

  return (
    <ErrorLayout
      code={status}
      label="Unexpected error"
      title={t("errors.unexpected.title")}
      description={t("errors.unexpected.description")}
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

      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex cursor-pointer items-center gap-2
rounded-lg border border-zinc-300 dark:border-zinc-800 bg-surface
px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300
transition-colors hover:border-zinc-400 dark:hover:border-zinc-700
hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-100
focus-visible:outline-none
focus-visible:ring-2 focus-visible:ring-emerald-500/40"
      >
        <RefreshCw className="size-4" />
        {t("errors.tryAgain")}
      </button>
    </ErrorLayout>
  );
}
