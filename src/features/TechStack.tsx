import { coreSkills, technologyGroups } from "@/constants/techStack";

export default function TechStack() {
  return (
    <section
      id="stack"
      className="bg-[#faf6f1]/85 px-5 py-20 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex items-center gap-6 sm:mb-12">
          <span className="text-sm font-bold tracking-wider text-orange-500">
            04
          </span>
          <span className="h-px w-8 bg-orange-500/50" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/70 sm:text-sm">
            Technologies & Tools
          </h2>
        </div>

        {/* Technologies */}
        <div className="divide-y divide-foreground/10">
          {technologyGroups.map((group) => (
            <div
              key={group.category}
              className="
                grid grid-cols-1 gap-5 py-7
                md:grid-cols-[220px_1fr]
                md:items-center md:gap-8
                lg:grid-cols-[240px_1fr]
              "
            >
              {/* Category */}
              <h3 className="text-base font-medium text-foreground sm:text-lg">
                {group.category}
              </h3>

              {/* Technology Items */}
              <div
                className="
                  grid grid-cols-2 gap-x-6 gap-y-6
                  sm:grid-cols-3
                  lg:grid-cols-5
                "
              >
                {group.technologies.map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <div
                      key={technology.name}
                      className="
                        group flex items-center gap-3
                        transition-transform duration-300
                        hover:translate-x-1
                      "
                    >
                      <Icon
                        size={30}
                        style={{ color: technology.color }}
                        className="
                          shrink-0 transition-transform
                          duration-300 group-hover:scale-110
                        "
                      />

                      <span className="text-sm font-medium text-foreground/75 transition-colors duration-300 group-hover:text-foreground sm:text-base">
                        {technology.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Core Skills */}
        <div
          className="
              mt-10 rounded-xl
              border border-orange-900/5
              bg-[#eee5d9]/70
              px-6 py-7
              transition-colors duration-300
              sm:px-8
              lg:mt-12 lg:px-10
            "
        >
          <div
            className="
              flex flex-col gap-6
              lg:flex-row lg:items-center
              lg:justify-between lg:gap-8
            "
          >
            <h3 className="shrink-0 text-base font-semibold text-foreground sm:text-lg">
              Core skills
            </h3>

            <div
              className="
                flex flex-wrap items-center
                gap-x-5 gap-y-4
                lg:justify-end lg:gap-x-0
              "
            >
              {coreSkills.map((skill, index) => (
                <div key={skill} className="flex items-center gap-5 lg:gap-7">
                  <span className="whitespace-nowrap text-sm text-foreground/65 sm:text-base">
                    {skill}
                  </span>

                  {index !== coreSkills.length - 1 && (
                    <span className="hidden h-5 w-px bg-foreground/15 lg:block lg:mr-7" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
