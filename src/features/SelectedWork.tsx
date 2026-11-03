import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/constants/projects";

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#faf6f1] px-5 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex items-center gap-5 sm:mb-12">
          <span className="text-sm font-bold tracking-wider text-orange-500">
            01
          </span>

          <span className="h-px w-8 bg-orange-500/50" />

          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/65 sm:text-sm">
            Selected Work
          </h2>
        </div>

        {projects.map((project) => (
          <article key={project.id} className="space-y-12 lg:space-y-16">
            {/* Project Overview */}
            <div className="grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
              {/* Project Image */}
              <div className="group relative min-w-0">
                <div className="overflow-hidden rounded-xl border border-orange-950/10 bg-white shadow-xl shadow-orange-950/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-950/10">
                  {/* Browser Header */}
                  <div className="flex h-9 items-center gap-2 border-b border-foreground/10 bg-[#fffaf5] px-4">
                    <span className="size-2.5 rounded-full bg-red-400" />
                    <span className="size-2.5 rounded-full bg-yellow-400" />
                    <span className="size-2.5 rounded-full bg-green-400" />

                    <div className="mx-auto hidden max-w-44 items-center justify-center rounded-md bg-foreground/5 px-4 py-1 text-[10px] text-foreground/40 sm:flex">
                      Project preview
                    </div>
                  </div>

                  {/* Screenshot */}
                  <div className="relative aspect-16/10 overflow-hidden bg-[#f5eee7]">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
                    />

                    {/* Subtle Hover Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-orange-500/0 transition-colors duration-500 group-hover:bg-orange-500/5" />
                  </div>
                </div>

                {/* Decorative Accent */}
                <div className="absolute -bottom-3 -right-3 -z-10 size-28 rounded-xl bg-orange-500/10 blur-xl" />
              </div>

              {/* Project Details */}
              <div className="flex flex-col items-start">
                <span className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/55 sm:text-xs">
                  {project.category}
                </span>

                <h3 className="max-w-lg font-serif text-[clamp(2.5rem,4vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.04em] text-foreground">
                  {project.title}
                </h3>

                <p className="mt-5 max-w-md text-base leading-[1.8] text-foreground/70 sm:text-lg">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-foreground/5 bg-foreground/5 px-4 py-2 text-xs font-medium text-foreground/70 transition-colors duration-300 hover:bg-orange-500/10 hover:text-orange-600 sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-9 flex w-full flex-wrap gap-3 sm:w-auto sm:gap-4">
                  <Button
                    nativeButton={false}
                    render={
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    size="lg"
                    className="group h-12 cursor-pointer rounded-lg bg-orange-500 px-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
                  >
                    Live demo
                    <ArrowUpRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>

                  <Button
                    nativeButton={false}
                    render={
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    variant="outline"
                    size="lg"
                    className="group h-12 cursor-pointer rounded-lg border-orange-500/70 bg-white/60 px-6 text-sm font-semibold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg"
                  >
                    Source code
                    <ExternalLink className="ml-1 size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Project Features */}
            <div className="grid gap-8 border-t border-foreground/10 pt-9 sm:grid-cols-3 sm:gap-6 lg:pt-12">
              {project.features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className={`
                      group flex flex-col items-start
                      transition-transform duration-300
                      hover:-translate-y-1
                      ${
                        index !== 0
                          ? "sm:border-l sm:border-foreground/10 sm:pl-7 lg:pl-10"
                          : ""
                      }
                    `}
                  >
                    <Icon
                      className="mb-4 size-7 text-orange-500 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.6}
                    />

                    <h4 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                      {feature.title}
                    </h4>

                    <p className="mt-2 max-w-sm text-sm leading-[1.8] text-foreground/65 sm:text-base">
                      {feature.description}
                    </p>

                    {feature.footer && (
                      <span className="mt-3 text-xs font-medium text-foreground/50 sm:text-sm">
                        {feature.footer}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
