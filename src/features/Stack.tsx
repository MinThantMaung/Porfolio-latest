import { ArrowUpRight, Code2 } from "lucide-react";
import { techStack, currentlyLearning } from "@/constants/techStack";

export default function Stack() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-12 pb-16">
      {/* Header */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Code2 className="size-6 text-zinc-500" />

          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Tech Stack
          </h1>
        </div>

        <p className="text-sm leading-7 text-zinc-400 sm:text-base">
          A collection of technologies, frameworks, and tools I use to build
          software. I'm always exploring new approaches to improve how I design,
          develop, and maintain applications.
        </p>
      </section>

      {/* Technology categories */}
      <div className="space-y-10">
        {techStack.map((category) => (
          <section key={category.id} className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg font-medium text-zinc-200">
                {category.title}
              </h2>

              <p className="text-sm leading-7 text-zinc-400">
                {category.description}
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
                    className="group inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-600 hover:text-emerald-400"
                  >
                    {tech.name}

                    <ArrowUpRight className="size-3 text-zinc-500 transition-colors group-hover:text-emerald-400" />
                  </a>
                ) : (
                  <span
                    key={tech.name}
                    className="rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-300"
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
      <section className="space-y-4 border-t border-zinc-800/60 pt-8">
        <div className="space-y-2">
          <h2 className="text-lg font-medium text-zinc-200">
            Currently Exploring
          </h2>

          <p className="text-sm leading-7 text-zinc-400">
            Technologies and engineering concepts I'm actively learning to
            expand my understanding of software development and infrastructure.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {currentlyLearning.map((tech) => (
            <span
              key={tech.name}
              className="rounded-md border border-emerald-900/40 bg-emerald-950/20 px-3 py-1.5 text-xs text-emerald-300/80"
            >
              {tech.name}
            </span>
          ))}
        </div>
      </section>

      {/* Engineering approach */}
      <section className="space-y-4 border-t border-zinc-800/60 pt-8">
        <h2 className="text-lg font-medium text-zinc-200">My Approach</h2>

        <div className="space-y-4 text-sm leading-7 text-zinc-400 sm:text-[15px]">
          <p>
            I believe choosing the right technology is just as important as
            knowing how to use it. I prefer tools that help create maintainable,
            scalable, and understandable applications.
          </p>

          <p>
            Rather than focusing only on frameworks, I enjoy understanding the
            concepts behind them — from application architecture and database
            design to performance, security, and testing.
          </p>
        </div>
      </section>
    </div>
  );
}
