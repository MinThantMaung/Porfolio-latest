import { ArrowUpRight, FolderGit2, LockKeyhole } from "lucide-react";

import { projects } from "@/constants/projects";
import type { Project } from "@/type/project.types";
import { FaGithub } from "react-icons/fa";
import { Trans, useTranslation } from "react-i18next";

type ProjectEntryProps = {
  project: Project;
  index: number;
};

function ProjectEntry({ project, index }: ProjectEntryProps) {
  const { t } = useTranslation();
  const { caseStudy } = project;
  const caseStudyKey = `projectData.${project.id}.caseStudy`;
  return (
    <article className="group space-y-4">
      {/* Project number and year */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-600">
          {String(index + 1).padStart(2, "0")}
          {" / "}
          {project.year}
        </span>

        <div className="flex items-center gap-2">
          {project.isPrivate && (
            <span className="inline-flex items-center gap-1 text-xs text-zinc-700 dark:text-zinc-300">
              <LockKeyhole className="size-3" />
              {t("projects.private")}
            </span>
          )}

          <span
            className={`rounded-full px-2 py-0.5 text-[11px] ${
              project.status === "completed"
                ? "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400"
                : "bg-zinc-200/60 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400"
            }`}
          >
            {project.status === "completed"
              ? t("projects.status.completed")
              : t("projects.status.inProgress")}
          </span>
        </div>
      </div>

      {/* Project title */}
      <div className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-2xl">
          {t(`projectData.${project.id}.title`, {
            defaultValue: project.title,
          })}
        </h2>

        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          {t(`projectData.${project.id}.subtitle`, {
            defaultValue: project.subtitle,
          })}
        </p>
      </div>

      <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
        {t(`projectData.${project.id}.description`, {
          defaultValue: project.description,
        })}
      </p>

      {caseStudy && (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            {t(`${caseStudyKey}.title`, { defaultValue: caseStudy.title })}
          </h3>
          {caseStudy.screenshot && (
            <img
              src={caseStudy.screenshot.src}
              alt={t(`${caseStudyKey}.screenshotAlt`, { defaultValue: caseStudy.screenshot.alt })}
              width={caseStudy.screenshot.width}
              height={caseStudy.screenshot.height}
              decoding="async"
              className="h-auto w-full rounded-lg border border-zinc-300 dark:border-zinc-800"
            />
          )}
          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
            {t(`${caseStudyKey}.description`, { defaultValue: caseStudy.description })}
          </p>
        </section>
      )}

      {/* Technical highlights */}
      <div className="space-y-2">
        <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
          {t("projects.highlights")}
        </h3>

        <ul className="space-y-2">
          {project.highlights.map((highlight, highlightIndex) => (
            <li
              key={`${project.id}-${highlightIndex}`}
              className="flex items-start gap-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 size-1 shrink-0 rounded-full bg-emerald-500/70"
              />

              <span>
                {t(`projectData.${project.id}.highlights.${highlightIndex}`, {
                  defaultValue: highlight,
                })}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-100/60 dark:bg-zinc-900/60 px-2.5 py-1 text-xs text-zinc-600 dark:text-zinc-400"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Project links */}
      {(project.githubUrl || project.demoUrl) && (
        <div className="flex flex-wrap items-center gap-5 pt-1">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
            >
              <FaGithub className="size-4" />
              {t("projects.source")}
              <ArrowUpRight className="size-3" />
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
            >
              {t("projects.liveDemo")}
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto w-full max-w-2xl space-y-12 pb-16">
      {/* Page introduction */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <FolderGit2 className="size-6 text-zinc-700 dark:text-zinc-300" />

          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            {t("projects.title")}
          </h1>
        </div>

        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
          {t("projects.description")}
        </p>
      </section>

      {/* Project list */}
      <div className="space-y-12">
        {projects.map((project, index) => (
          <div key={project.id}>
            <ProjectEntry project={project} index={index} />

            {index < projects.length - 1 && (
              <div className="mt-12 border-b border-zinc-300/60 dark:border-zinc-800/60" />
            )}
          </div>
        ))}
      </div>

      {/* Footer note */}
      <section className="border-t border-zinc-300/60 dark:border-zinc-800/60 pt-8">
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          <Trans
            i18nKey="projects.footer"
            components={{
              github: (
                <a
                  href="https://github.com/MinThantMaung"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
                />
              ),
              externalLink: (
                <ArrowUpRight className="size-3" aria-hidden="true" />
              ),
            }}
          />
        </p>
      </section>
    </div>
  );
}
