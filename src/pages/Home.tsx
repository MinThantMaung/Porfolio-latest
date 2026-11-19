import { featuredProjects } from "@/constants/projects";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const currentStack = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
];

const exploring = ["Vitest", "Docker", "AWS", "System Design"];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-12 pb-16">
      {/* Introduction */}
      <section className="space-y-5">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Min Thant Maung
          </h1>

          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Hey! I'm Min, a full-stack software engineer based in Japan. I enjoy
            building useful applications, exploring new technologies, and
            solving challenging problems.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <MapPin className="size-4" />
          <span>Japan</span>
        </div>
      </section>

      {/* Currently */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-200">Currently</h2>

        <div className="space-y-2 text-sm leading-7 text-zinc-400">
          <p>
            Working as a software engineer at{" "}
            <span className="font-medium text-zinc-200">
              Global Innovation Consulting
            </span>
            , contributing to full-stack web applications and technical
            development.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span>Working with</span>

            {currentStack.map((tech) => (
              <span
                key={tech}
                className="rounded bg-zinc-800/70 px-2 py-0.5 text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span>Exploring</span>

            {exploring.map((tech) => (
              <span
                key={tech}
                className="rounded bg-zinc-800/70 px-2 py-0.5 text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-200">A little about me</h2>

        <div className="space-y-4 text-sm leading-7 text-zinc-400 sm:text-[15px]">
          <p>
            My journey into software development started with Android
            applications in 2020. Over time, my interests shifted toward web
            development, where I discovered how much I enjoy working across both
            frontend and backend systems.
          </p>

          <p>
            Today, I primarily build applications using React, TypeScript,
            Node.js, and PostgreSQL. I like understanding how different parts of
            a system connect, from designing interfaces to developing APIs and
            working with databases.
          </p>

          <p>
            I'm particularly interested in writing maintainable code, improving
            application architecture, and learning technologies that help me
            become a better engineer.
          </p>

          <p>
            You can explore more about my{" "}
            <Link
              to="/stack"
              className="font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-emerald-400"
            >
              tech stack
            </Link>{" "}
            or check out the{" "}
            <Link
              to="/projects"
              className="font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-emerald-400"
            >
              projects I've built
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-5">
        <h2 className="text-lg font-medium text-zinc-200">Experience</h2>

        <div className="space-y-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-sm font-medium text-zinc-200">
                System Engineer
              </h3>
              <p className="text-sm text-zinc-400">
                Global Innovation Consulting · Japan
              </p>
            </div>

            <span className="text-xs text-zinc-500">Oct 2024 — Present</span>
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-sm font-medium text-zinc-200">
                Web Developer
              </h3>
              <p className="text-sm text-zinc-400">
                Global Innovation Consulting · Myanmar
              </p>
            </div>

            <span className="text-xs text-zinc-500">Jan 2023 — Sep 2024</span>
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-sm font-medium text-zinc-200">
                Android Developer
              </h3>
              <p className="text-sm text-zinc-400">Hex Creative</p>
            </div>

            <span className="text-xs text-zinc-500">Jul 2020 — Dec 2022</span>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-zinc-200">Selected Work</h2>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-emerald-400"
          >
            All projects
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="space-y-6">
          {featuredProjects.map((project) => (
            <article key={project.id} className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-zinc-200">
                    {project.title}
                  </h3>

                  <p className="text-xs text-zinc-500">
                    {project.subtitle} · {project.year}
                  </p>
                </div>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} demo`}
                    className="text-zinc-500 transition-colors hover:text-emerald-400"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>

              <p className="text-sm leading-6 text-zinc-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-zinc-800/60 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Beyond coding */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-200">Beyond coding</h2>

        <div className="space-y-4 text-sm leading-7 text-zinc-400 sm:text-[15px]">
          <p>
            Outside of programming, I enjoy traveling, photography, and gaming.
            I especially love capturing moments through photography because they
            become memories I can look back on years later.
          </p>

          <p>
            I believe growth comes from challenging ourselves, staying curious,
            and continuously exploring new ideas.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-200">Find me on</h2>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* GitHub */}
          <a
            href="https://github.com/MinThantMaung"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-emerald-400"
          >
            <FaGithub className="size-4" />
            GitHub
            <ArrowUpRight className="size-3" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/min-thant-maung-2620411b3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-emerald-400"
          >
            <FaLinkedin className="size-4" />
            LinkedIn
            <ArrowUpRight className="size-3" />
          </a>

          {/* Email */}
          <a
            href="mailto:minthantmg169@gmail.com"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-emerald-400"
          >
            <Mail className="size-4" />
            Email
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </section>
    </div>
  );
}
