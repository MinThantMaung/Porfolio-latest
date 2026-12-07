import type { ReactNode } from "react";

type ErrorLayoutProps = {
  code: number;
  label: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function ErrorLayout({
  code,
  label,
  title,
  description,
  children,
}: ErrorLayoutProps) {
  return (
    <main
      className="fixed inset-0 z-50 flex min-h-dvh
      items-center justify-center overflow-y-auto
      bg-page px-6 py-12 text-center"
    >
      {/* Dotted background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
        bg-[radial-gradient(#18181b15_1px,transparent_1px)] dark:bg-[radial-gradient(#ffffff15_1px,transparent_1px)]
        bg-size-[20px_20px]
        mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      {/* Error content */}
      <div className="relative z-10 w-full max-w-lg">
        <p
          className="mb-6 font-mono text-xs font-medium
          uppercase tracking-[0.25em] text-emerald-800 dark:text-emerald-400"
        >
          // {label}
        </p>

        <span
          aria-hidden="true"
          className="block bg-linear-to-b from-emerald-400
          to-emerald-700 bg-clip-text font-mono
          text-[100px] font-extrabold leading-none
          tracking-tighter text-transparent
          sm:text-[140px]"
        >
          {code}
        </span>

        <h1
          className="mt-6 text-2xl font-semibold
          tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-3xl"
        >
          {title}
        </h1>

        <p
          className="mx-auto mt-4 max-w-md text-sm
          leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base"
        >
          {description}
        </p>

        <div
          className="mt-8 flex flex-wrap items-center
          justify-center gap-3"
        >
          {children}
        </div>
      </div>
    </main>
  );
}