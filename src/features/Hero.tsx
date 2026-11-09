
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const cvUrl =
    "https://drive.google.com/file/d/1RHZ70hbNaDx6DMejMmldb9bcMn9blk55/view?usp=sharing";

  return (
    <section
      id="home"
      className="
        relative isolate flex min-h-svh
        items-center overflow-hidden
        bg-[#faf6f1]
      "
    >
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-20
          bg-cover bg-no-repeat
          bg-position-[65%_center]
          sm:bg-position-[68%_center]
          lg:bg-position-[75%_center]
          2xl:bg-position-[center_center]
        "
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
      />

      {/* Main Gradient Overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10

          bg-linear-to-b
          from-[#faf6f1]/98
          via-[#faf6f1]/94
          to-[#faf6f1]/75

          sm:bg-linear-to-r
          sm:from-[#faf6f1]/98
          sm:via-[#faf6f1]/85
          sm:to-[#faf6f1]/40

          lg:from-[#faf6f1]/98
          lg:via-[#faf6f1]/65
          lg:to-transparent

          xl:from-[#faf6f1]/95
          xl:via-[#faf6f1]/40
          xl:to-transparent
        "
      />

      {/* Subtle Bottom Fade */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 bottom-0
          -z-10 h-32
          bg-linear-to-t
          from-[#faf6f1]/80
          to-transparent
        "
      />

      {/* Main Container */}
      <div
        className="
          relative mx-auto flex w-full
          max-w-7xl items-center
          px-5 pb-16 pt-28
          sm:px-8 sm:pb-20 sm:pt-32
          lg:px-16 lg:py-36
        "
      >
        {/* Content */}
        <div
          className="
            flex w-full max-w-2xl
            animate-fade-up
            flex-col items-start
          "
        >
          {/* Intro */}
          <div
            className="
              mb-6 flex flex-wrap items-center
              gap-x-3 gap-y-2
              text-[10px] font-semibold
              uppercase tracking-[0.16em]
              text-foreground/65
              sm:mb-8 sm:text-xs
              sm:tracking-[0.2em]
            "
          >
            <span>Min Thant Maung</span>

            <span className="size-1 rounded-full bg-orange-500" />

            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-orange-500" />
              Based in Japan
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              max-w-2xl font-serif font-medium
              text-[clamp(3rem,10vw,4rem)]
              leading-[1.08]
              tracking-[-0.045em]
              text-foreground
              sm:text-[clamp(4rem,7vw,5.5rem)]
              lg:text-[clamp(4.5rem,6vw,6rem)]
            "
          >
            Full-stack
            <br />
            <span className="text-orange-500">
              Developer
            </span>
          </h1>

          {/* Accent Line */}
          <div
            className="
              my-6 h-0.75 w-12
              rounded-full bg-orange-500
              sm:my-8 sm:w-14
            "
          />

          {/* Professional Description */}
          <div className="max-w-lg space-y-3">
            <p
              className="
                text-base font-semibold
                tracking-tight text-foreground
                sm:text-lg
                lg:text-xl
              "
            >
              Building modern digital experiences.
            </p>

            <p
              className="
                text-sm leading-[1.85]
                text-foreground/70
                sm:text-base
                lg:text-[17px]
              "
            >
              I design and develop modern web applications,
              combining intuitive user interfaces with reliable
              backend systems. I focus on clean architecture,
              maintainable code, and building practical solutions
              to real-world problems.
            </p>
          </div>

          {/* Action Buttons */}
          <div
            className="
              mt-8 flex w-full flex-col gap-3
              sm:mt-10 sm:w-auto
              sm:flex-row sm:flex-wrap sm:gap-4
            "
          >
            <Button
              nativeButton={false}
              render={<a href="#work" />}
              size="lg"
              className="
                group h-12 w-full cursor-pointer
                rounded-lg bg-orange-500
                px-7 text-sm font-semibold
                text-white
                shadow-lg shadow-orange-500/15
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-orange-600
                hover:shadow-xl
                hover:shadow-orange-500/25
                sm:w-auto
              "
            >
              Explore my work
              <ArrowDown
                className="
                  ml-2 size-4
                  transition-transform duration-300
                  group-hover:translate-y-1
                "
              />
            </Button>

            <Button
              nativeButton={false}
              render={
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              size="lg"
              variant="outline"
              className="
                group h-12 w-full cursor-pointer
                rounded-lg border-orange-500/50
                bg-white/70 px-7
                text-sm font-semibold
                text-orange-600
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-orange-500
                hover:bg-orange-500
                hover:text-white
                hover:shadow-lg
                sm:w-auto
              "
            >
              View resume
              <ArrowUpRight
                className="
                  ml-2 size-4
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </Button>
          </div>

          {/* Social Links */}
          <div
            className="
              mt-9 flex flex-wrap items-center
              gap-5 sm:mt-12
            "
          >
            <a
              href="https://github.com/MinThantMaung"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group flex items-center gap-2
                text-sm font-medium
                text-foreground/60
                transition-colors duration-300
                hover:text-orange-500
              "
            >
              <FaGithub
                className="
                  size-4.5
                  transition-transform duration-300
                  group-hover:-translate-y-0.5
                "
              />
              GitHub
            </a>

            <span className="h-4 w-px bg-foreground/20" />

            <a
              href="https://www.linkedin.com/in/min-thant-maung-2620411b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group flex items-center gap-2
                text-sm font-medium
                text-foreground/60
                transition-colors duration-300
                hover:text-orange-500
              "
            >
              <FaLinkedin
                className="
                  size-4.5
                  transition-transform duration-300
                  group-hover:-translate-y-0.5
                "
              />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
