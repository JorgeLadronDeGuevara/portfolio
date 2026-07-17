"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/types/project";
import Badge from "@/components/ui/Badge";
import { useLanguage } from "@/hooks/useLanguage";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const { language, t } = useLanguage();

  return (
    <article className="group grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:border-blue-500/40 lg:grid-cols-[1fr_1fr]">
      <div className="relative min-h-[420px] overflow-hidden border-b border-white/10 bg-[#020617] p-8 lg:border-b-0 lg:border-r">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(37,99,235,0.38),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(124,58,237,0.28),transparent_35%)]" />

        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="w-full max-w-lg rounded-[1.5rem] border border-white/10 bg-[#05070d]/90 p-4 shadow-2xl transition duration-500 group-hover:-translate-y-2">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-blue-400">
                {t.work.featuredProject}
              </p>

              <h3 className="mt-5 text-3xl font-black text-white">
                {project.title[language]}
              </h3>

              <p className="mt-4 text-sm leading-6 text-slate-400">
                {project.shortDescription[language]}
              </p>
            </div>
          </div>
        </div>

        <span className="absolute left-8 top-8 z-20 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-slate-300 backdrop-blur">
          0{index + 1}
        </span>
      </div>

      <div className="p-8 md:p-10">
        <div className="flex flex-wrap gap-3">
          <Badge>{project.type[language]}</Badge>

          <Badge>
            <span className="inline-flex items-center gap-1">
              <Lock size={13} />
              {project.status[language]}
            </span>
          </Badge>
        </div>

        <h3 className="mt-8 text-3xl font-black tracking-tight text-white md:text-4xl">
          {project.title[language]}
        </h3>

        <p className="mt-4 text-slate-400">
          {project.shortDescription[language]}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-white">
              {t.work.problem}
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              {project.problem[language]}
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-white">
              {t.work.solution}
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              {project.solution[language]}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={`/work/${project.slug}`}
          className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-400 transition group-hover:text-blue-300"
        >
          {t.work.viewProject}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}