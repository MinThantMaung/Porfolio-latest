import { experiences } from "@/constants/experience";
import { BriefcaseBusiness } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#faf6f1] px-5 py-24 sm:px-10 lg:px-16"
    >
      {/* Subtle Decoration */}
      <div className="pointer-events-none absolute -left-40 bottom-0 size-96 rounded-full bg-orange-100/30 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Label */}
        <div className="mb-8 flex items-center gap-5">
          <span className="text-sm font-bold tracking-wider text-orange-500">
            02
          </span>

          <span className="h-px w-8 bg-orange-500/50" />

          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/65 sm:text-sm">
            Experience
          </h2>
        </div>

       {/* Main Heading */}
        <div className="mb-12 sm:mb-16">
          <h3 className="font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-foreground">
            Experience &amp;
            <br className="sm:hidden" />{" "}
            <span className="text-orange-500">expertise</span>
          </h3>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-foreground/65 sm:text-lg">
            Building reliable, scalable, and user-focused software
            solutions through hands-on experience across diverse
            technologies. Committed to continuous improvement,
            clean architecture, and delivering meaningful results.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute bottom-10 left-2.25 top-5 w-px bg-linear-to-b from-orange-500 via-orange-400/60 to-orange-200" />

          <div className="space-y-0">
            {experiences.map((experience) => (
              <div
                key={experience.period}
                className="group relative grid gap-6 pb-12 pl-10 last:pb-0 md:grid-cols-[240px_1fr] md:gap-12 md:pl-14 lg:grid-cols-[300px_1fr]"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-2 flex size-4.75 items-center justify-center rounded-full border-2 border-orange-500 bg-[#fffdfa]">
                  <div className="size-2 rounded-full bg-orange-500 transition-transform duration-300 group-hover:scale-125" />
                </div>

                {/* Date */}
                <div className="flex items-start gap-3">
                  <span className="pt-1 text-sm font-medium tracking-wide text-foreground/55 sm:text-base">
                    {experience.period}
                  </span>

                  {experience.current && (
                    <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-orange-600">
                      Current
                    </span>
                  )}
                </div>

                {/* Experience Details */}
                <div className="relative border-b border-foreground/10 pb-8 transition-colors duration-300 group-last:border-none group-last:pb-0 group-hover:border-orange-500/25">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-serif text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-orange-600 sm:text-3xl">
                        {experience.role}
                      </h4>

                      <div className="mt-2 flex items-center gap-2 text-sm font-medium text-foreground/55">
                        <BriefcaseBusiness className="size-4 text-orange-500" />
                        {experience.company}
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-sm leading-[1.85] text-foreground/70 sm:text-base">
                    {experience.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-foreground/10 bg-[#faf6f1] px-3 py-1.5 text-xs font-medium text-foreground/65 transition-all duration-300 group-hover:border-orange-500/15"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
