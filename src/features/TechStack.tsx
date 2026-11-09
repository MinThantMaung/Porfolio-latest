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

        {/* Core Skills */}
        <div
          className="
    mt-10 rounded-2xl
    border border-orange-500/10
    bg-white/50
    px-6 py-7
    shadow-sm shadow-orange-900/3
    transition-all duration-300
    hover:border-orange-500/20
    sm:px-8
    lg:mt-12 lg:px-10
  "
        >
          <div
            className="
      flex flex-col gap-5
      lg:flex-row lg:items-center
      lg:justify-between lg:gap-8
    "
          >
            {/* Title */}
            <div className="flex shrink-0 items-center gap-3">
              <span className="h-5 w-1 rounded-full bg-orange-500" />

              <h3 className="text-base font-semibold text-foreground sm:text-lg">
                Core skills
              </h3>
            </div>

            {/* Skills */}
            <div
              className="
        flex flex-wrap items-center
        gap-2.5
        lg:justify-end
      "
            >
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  className="
            rounded-full
            border border-orange-500/10
            bg-[#faf6f1]
            px-4 py-2
            text-xs font-medium
            text-foreground/75
            transition-all duration-300
            hover:border-orange-500/30
            hover:bg-orange-500/5
            hover:text-orange-600
            sm:text-sm
          "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
