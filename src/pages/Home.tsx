import { featuredProjects } from "@/constants/projects";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
  return (
    <div className="mx-auto w-full max-w-2xl space-y-12 pb-16">
      {/* Introduction */}
      <section className="space-y-5">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            Min Thant Maung
          </h1>

          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
            {t("home.introduction")}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <MapPin className="size-4" />
          <span>{t("home.location")}</span>
        </div>
      </section>

      {/* Currently */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
          {t("home.currently.title")}
        </h2>

        <div className="space-y-2 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          <p>
            <Trans
              i18nKey="home.currently.workDescription"
              components={{
                company: <span className="font-medium text-zinc-800 dark:text-zinc-200" />,
              }}
            />
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span>{t("home.currently.workingWith")}</span>

            {currentStack.map((tech) => (
              <span
                key={tech}
                className="rounded bg-zinc-200/70 dark:bg-zinc-800/70 px-2 py-0.5 text-xs text-zinc-700 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span>{t("home.currently.exploring")}</span>

            {exploring.map((tech) => (
              <span
                key={tech}
                className="rounded bg-zinc-200/70 dark:bg-zinc-800/70 px-2 py-0.5 text-xs text-zinc-700 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
          {t("home.about.title")}
        </h2>

        <div className="space-y-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
          <p>{t("home.about.paragraph1")}</p>

          <p>{t("home.about.paragraph2")}</p>

          <p>{t("home.about.paragraph3")}</p>

          <p>
            <Trans
              i18nKey="home.about.explore"
              components={{
                stack: (
                  <Link
                    to="/stack"
                    className="font-medium text-zinc-800 dark:text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
                  />
                ),
                projects: (
                  <Link
                    to="/projects"
                    className="font-medium text-zinc-800 dark:text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
                  />
                ),
              }}
            />
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-5">
        <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
          {t("home.experience.title")}
        </h2>

        <div className="space-y-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {t("home.experience.systemEngineer")}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Global Innovation Consulting · {t("home.experience.japan")}
              </p>
            </div>

            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {t("home.experience.period1")}
            </span>
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {t("home.experience.webDeveloper")}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Global Innovation Consulting · {t("home.experience.myanmar")}
              </p>
            </div>

            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {t("home.experience.period2")}
            </span>
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {t("home.experience.androidDeveloper")}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Hex Creative</p>
            </div>

            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {t("home.experience.period3")}
            </span>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
            {t("home.selectedWork.title")}
          </h2>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs text-zinc-700 dark:text-zinc-300 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            {t("home.selectedWork.allProjects")}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="space-y-6">
          {featuredProjects.map((project) => (
            <article key={project.id} className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {t(`projectData.${project.id}.title`, {
                      defaultValue: project.title,
                    })}
                  </h3>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    {t(`projectData.${project.id}.subtitle`, {
                      defaultValue: project.subtitle,
                    })}{" "}
                    · {project.year}
                  </p>
                </div>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("home.selectedWork.viewDemo", {
                      title: t(`projectData.${project.id}.title`, {
                        defaultValue: project.title,
                      }),
                    })}
                    className="text-zinc-600 dark:text-zinc-500 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>

              <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {t(`projectData.${project.id}.description`, {
                  defaultValue: project.description,
                })}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-zinc-200/60 dark:bg-zinc-800/60 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-400"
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
        <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
          {t("home.beyondCoding.title")}
        </h2>

        <div className="space-y-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
          <p>{t("home.beyondCoding.paragraph1")}</p>
          <p>{t("home.beyondCoding.paragraph2")}</p>
        </div>
      </section>

      {/* Contact */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200">
          {t("home.contact.title")}
        </h2>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* GitHub */}
          <a
            href="https://github.com/MinThantMaung"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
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
            className="inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            <FaLinkedin className="size-4" />
            LinkedIn
            <ArrowUpRight className="size-3" />
          </a>

          {/* Email */}
          <a
            href="mailto:minthantmg169@gmail.com"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            <Mail className="size-4" />
            {t("home.contact.email")}
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </section>
    </div>
  );
}
