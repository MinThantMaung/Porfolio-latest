
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const email = "minthantmg169@gmail.com";

  const cvUrl =
    "https://drive.google.com/file/d/1RHZ70hbNaDx6DMejMmldb9bcMn9blk55/view?usp=sharing";

  const githubUrl = "https://github.com/MinThantMaung";
  const linkedInUrl =
    "https://www.linkedin.com/in/min-thant-maung-2620411b3/";

  const emailUrl = `mailto:${email}?subject=${encodeURIComponent(
    "Portfolio Inquiry"
  )}`;

  return (
    <section
      id="contact"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#faf6f1] px-5 py-24 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-orange-200/15 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">

          <div>
            <div className="mb-10 flex items-center gap-5">
              <span className="text-sm font-bold tracking-wider text-orange-500">
                05
              </span>

              <span className="h-px w-8 bg-orange-500/50" />

              <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/65 sm:text-sm">
                Contact
              </h2>
            </div>

            <h3 className="max-w-2xl font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-foreground">
              Let's build
              <br />
              something{" "}
              <span className="text-orange-500">useful.</span>
            </h3>

            <div className="my-7 h-1 w-14 rounded-full bg-orange-500" />

            <p className="max-w-lg text-base leading-[1.9] text-foreground/70 sm:text-lg">
              Interested in my work? I'd love to hear about your
              team, upcoming opportunities, or ideas worth
              building together.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-5 sm:mt-12">

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:text-orange-500"
              >
                <FaGithub className="size-5" />
                Github
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span className="hidden h-5 w-px bg-foreground/15 sm:block" />

              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:text-orange-500"
              >
                <FaLinkedin className="size-5" />
                LinkedIn
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span className="hidden h-5 w-px bg-foreground/15 sm:block" />

              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:text-orange-500"
              >
                <FileText className="size-5" />
                Resume
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-orange-950/5 bg-[#fffaf5]/90 p-6 shadow-xl shadow-orange-950/5 sm:p-8 lg:p-10">

            <div className="mb-8 flex size-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
              <Mail className="size-7" strokeWidth={1.7} />
            </div>

            <h4 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Have an idea?
              <br />
              <span className="text-orange-500">
                Let's talk.
              </span>
            </h4>

            <p className="mt-5 max-w-md text-sm leading-7 text-foreground/65 sm:text-base">
              I'm always open to discussing interesting
              projects, collaborations, and new opportunities.
              Feel free to reach out.
            </p>

            <div className="my-8 h-px w-full bg-foreground/10" />

            <div className="mb-7">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/45">
                Get in touch
              </p>

              <a
                href={emailUrl}
                className="group inline-flex max-w-full items-center gap-2 break-all text-base font-medium text-foreground transition-colors hover:text-orange-500 sm:text-lg"
              >
                {email}
                <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <a
              href={emailUrl}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-orange-500 text-sm font-semibold text-white shadow-md shadow-orange-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20"
            >
              <Mail className="size-4" />
              Send me an email
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="mt-5 text-center text-xs text-foreground/45">
              Looking forward to hearing from you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
