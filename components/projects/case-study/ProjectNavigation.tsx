"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectNavigationProps = {
  project: Project;
  previous?: Project;
  next?: Project;
  locale: Locale;
};

export default function ProjectNavigation({
  project,
  previous,
  next,
  locale,
}: ProjectNavigationProps) {
  const labels =
    locale === "es"
      ? {
          previous: "Proyecto anterior",
          next: "Siguiente proyecto",
          all: "Todos los proyectos",
        }
      : {
          previous: "Previous project",
          next: "Next project",
          all: "All projects",
        };
  
  const theme = getProjectTheme(project.theme);

  return (
    <section className="py-5">
      <div className="grid items-center gap-5 border-t border-white/10 pt-6 md:grid-cols-[1fr_auto_1fr]">
        {/* Proyecto anterior */}
        <div className="min-w-0">
          {previous && (
            <Link
              href={`/work/${previous.slug}`}
              className="group flex items-center gap-4"
            >
              <div className={`
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.03]
                  text-white
                  transition
                  ${theme.accentHoverBorder}
                  ${theme.accentHoverSoft}
                `}
              >
                <ArrowLeft size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  {labels.previous}
                </p>

                <h3 className={`
                  truncate
                  font-semibold
                  text-white
                  transition
                  ${theme.accentHoverText}
                `}>
                  {previous.title[locale]}
                </h3>

                <p className="truncate text-sm text-slate-400">
                  {previous.type[locale]}
                </p>
              </div>
            </Link>
          )}
        </div>

        {/* Todos los proyectos */}
        <Link
          href="/#work"
          aria-label={labels.all}
          className={`
            mx-auto
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            border-white/10
            bg-white/[0.03]
            px-4
            py-3
            text-sm
            font-semibold
            text-white
            transition
            ${theme.accentHoverBorder}
            ${theme.accentHoverSoft}
          `}
        >
          <LayoutGrid size={18} />
          <span className="hidden sm:inline">{labels.all}</span>
        </Link>

        {/* Proyecto siguiente */}
        <div className="flex min-w-0 justify-end">
          {next && (
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center gap-4 text-right"
            >
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  {labels.next}
                </p>

                <h3
                  className={`
                    truncate
                    font-semibold
                    text-white
                    transition
                    ${theme.accentHoverText}
                  `}
                >
                  {next.title[locale]}
                </h3>

                <p className="truncate text-sm text-slate-400">
                  {next.type[locale]}
                </p>
              </div>

              <div
                className={`
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.03]
                  text-white
                  transition
                  ${theme.accentHoverBorder}
                  ${theme.accentHoverSoft}
                `}
              >
                <ArrowRight size={18} />
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}