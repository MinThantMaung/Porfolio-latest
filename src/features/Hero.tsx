import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const cvUrl =
    "https://drive.google.com/file/d/1RHZ70hbNaDx6DMejMmldb9bcMn9blk55/view?usp=sharing";

  const downloadResume = () => {
    window.open(cvUrl, "_blank", "noopener,noreferrer");
  };

  const gotoGithub = () => {
    window.open(
      "https://github.com/MinThantMaung",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const gotoLinkedIn = () => {
    window.open(
      "https://www.linkedin.com/in/min-thant-maung-2620411b3/",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#faf6f1] pt-16"
    >
      {/* Background Image */}
      <div
        className="
          absolute inset-0 -z-20
          bg-cover bg-no-repeat
          bg-position-[70%_center]
          sm:bg-position-[65%_center]
          lg:bg-position-[75%_center]
          2xl:bg-right
        "
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="
          absolute inset-0 -z-10
          bg-linear-to-b
          from-[#faf6f1]/98
          via-[#faf6f1]/95
          to-[#faf6f1]/80
          sm:bg-linear-to-r
          sm:from-[#faf6f1]/95
          sm:via-[#faf6f1]/75
          sm:to-[#faf6f1]/30
          lg:from-[#faf6f1]/85
          lg:via-[#faf6f1]/35
          lg:to-transparent
        "
      />

      {/* Main Content */}
      <div
        className="
          mx-auto w-full max-w-7xl
          px-5 py-12
          sm:px-8 sm:py-16
          lg:px-16 lg:py-24
        "
      >
        <div
          className="
            flex max-w-180 animate-fade-up
            flex-col items-start
          "
        >
          {/* Intro */}
          <div
            className="
              mb-6 flex flex-wrap items-center
              gap-x-2 gap-y-2
              text-[10px] font-semibold uppercase
              tracking-[0.14em] text-foreground/70
              sm:mb-8 sm:gap-3 sm:text-xs
              sm:tracking-[0.22em]
              lg:text-sm
            "
          >
            <span>Min Thant Maung</span>

            <span className="size-1 rounded-full bg-orange-500" />

            <span className="flex items-center gap-1">
              <MapPin className="size-3 text-orange-500 sm:size-3.5" />
              Based in Japan
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              font-serif font-medium
              text-[clamp(2.5rem,9vw,3.5rem)]
              leading-[1.12]
              tracking-[-0.04em]
              text-foreground
              sm:text-[clamp(3.5rem,7vw,4.5rem)]
              lg:text-[clamp(4rem,5.2vw,5.5rem)]
              lg:leading-[1.08]
            "
          >
            Full-stack
            <br />
            developer<span className="text-orange-500">.</span>
            <br />
            <span className="text-orange-500">Front-end</span> at heart.
          </h1>

          {/* Accent Divider */}
          <div
            className="
              my-5 h-0.75 w-10 rounded-full
              bg-orange-500
              sm:my-7 sm:w-12
            "
          />

          {/* Description */}
          <p
            className="
              max-w-md text-sm leading-[1.8]
              text-foreground/75
              sm:text-base
              lg:max-w-lg lg:text-lg
            "
          >
            I build intuitive React interfaces and the APIs, databases, and
            services behind them.
          </p>

          {/* Action Buttons */}
          <div
            className="
              mt-7 flex w-full flex-col gap-3
              sm:mt-9 sm:w-auto sm:flex-row
              sm:flex-wrap sm:gap-4
            "
          >
            <Button
              nativeButton={false}
              render={<a href="#work" />}
              size="lg"
              className="
    group h-12 w-full cursor-pointer
    rounded-lg bg-orange-500
    px-6 text-sm font-semibold text-white
    shadow-md shadow-orange-500/15
    transition-all duration-300
    hover:-translate-y-1
    hover:bg-orange-600
    hover:shadow-xl
    hover:shadow-orange-500/20
    sm:w-auto sm:px-7
  "
            >
              Explore my work
              <ArrowDown className="ml-2 size-4 transition-transform duration-300 group-hover:translate-y-1" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={downloadResume}
              className="
                group h-12 w-full cursor-pointer
                rounded-lg border-orange-500/70
                bg-white/60 px-6
                text-sm font-semibold text-orange-600
                backdrop-blur-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:border-orange-500
                hover:bg-orange-500
                hover:text-white
                hover:shadow-lg
                sm:w-auto sm:px-7
              "
            >
              Download resume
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
          <div className="mt-8 flex items-center gap-5 sm:mt-10">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              onClick={gotoGithub}
              className="
                group flex items-center gap-2
                text-sm font-medium
                text-foreground/65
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

            <div className="h-4 w-px bg-foreground/20" />

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              onClick={gotoLinkedIn}
              className="
                group flex items-center gap-2
                text-sm font-medium
                text-foreground/65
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
