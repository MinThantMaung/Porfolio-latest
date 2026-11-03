import { highlights } from "@/constants/about";

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#faf6f1] px-5 py-24 sm:px-10 lg:px-16"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-orange-200/15 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Label */}
        <div className="mb-12 flex items-center gap-5 sm:mb-16">
          <span className="text-sm font-bold tracking-wider text-orange-500">
            03
          </span>
          <span className="h-px w-8 bg-orange-500/50" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/65 sm:text-sm">
            About me
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <h3 className="font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-foreground">
              Thoughtful
              <br />
              interfaces<span className="text-orange-500">.</span>
              <br />
              Solid
              <br className="hidden sm:block" />
              foundations<span className="text-orange-500">.</span>
            </h3>

            {/* Accent line */}
            <div className="mt-8 h-1 w-14 rounded-full bg-orange-500" />
          </div>

          {/* Right Column */}
          <div className="flex max-w-xl flex-col">
            <span className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
              A little about me
            </span>

            <p className="text-base leading-[1.95] text-foreground/75 sm:text-lg">
              I'm Min, a developer based in Japan who enjoys building things
              that work beautifully, inside and out. From crafting intuitive
              interfaces to designing the systems behind them, I focus on
              turning ideas into thoughtful, reliable applications.
            </p>

            <p className="mt-5 text-base leading-[1.95] text-foreground/75 sm:text-lg">
              I care about building intuitive interfaces, writing maintainable
              code, and creating applications that feel simple to use, even when
              the technology behind them is complex.
            </p>

            {/* Highlights */}
            <div className="mt-9 border-t border-foreground/10 pt-7">
              <div className="flex flex-wrap gap-x-7 gap-y-5">
                {highlights.map(({ icon: Icon, label }) => (
                  <div key={label} className="group flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white">
                      <Icon className="size-4" />
                    </div>

                    <span className="text-sm font-medium text-foreground/75 transition-colors duration-300 group-hover:text-foreground">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
