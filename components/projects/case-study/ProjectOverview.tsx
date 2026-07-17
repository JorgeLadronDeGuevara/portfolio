"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  Layers3,
  UserRound,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectOverviewProps = {
  project: Project;
  locale: Locale;
};

export default function ProjectOverview({
  project,
  locale,
}: ProjectOverviewProps) {
  const labels =
    locale === "es"
      ? {
          sectionTitle: "Resumen",
          client: "Cliente",
          role: "Rol",
          duration: "Duración",
          projectType: "Tipo de proyecto",
          website: "Sitio web",
          visitWebsite: "Visitar sitio",
        }
      : {
          sectionTitle: "Overview",
          client: "Client",
          role: "Role",
          duration: "Duration",
          projectType: "Project type",
          website: "Website",
          visitWebsite: "Visit website",
        };

  const infoItems = [
    {
        label: labels.client,
        value: project.client?.[locale],
        icon: UserRound,
    },
    {
        label: labels.role,
        value: project.role?.[locale],
        icon: BriefcaseBusiness,
    },
    {
        label: labels.duration,
        value: project.duration?.[locale],
        icon: CalendarDays,
    },
    {
        label: labels.projectType,
        value: project.projectType?.[locale],
        icon: Layers3,
    },
  ].filter(
    (
        item,
    ): item is {
        label: string;
        value: string;
        icon: typeof UserRound;
    } => typeof item.value === "string" && item.value.length > 0,
  );

  const theme = getProjectTheme(project.theme);

  return (
    <section className="relative pb-4">
      <Container>
        <FadeIn>
          <div
            className="
              relative
              overflow-hidden
              rounded-[1.6rem]
              border
              border-white/10
              bg-[#07101b]/90
              shadow-[0_28px_80px_rgba(0,0,0,0.28)]
            "
          >
            {/* Luces ambientales */}
            <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-blue-500/[0.045] blur-[100px]" />

            <div
              className={`
                pointer-events-none
                absolute
                -right-20
                top-1/2
                h-64
                w-64
                -translate-y-1/2
                rounded-full
                ${theme.accentGlow}
                opacity-20
                blur-[110px]
              `}
            />

            <div className="relative p-5 sm:p-7 lg:p-8">
              {/* Encabezado */}
              <div>
                <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
                  {labels.sectionTitle}
                </h2>

                <div
                  className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
                />
              </div>

              <div className="mt-6 grid gap-7 lg:grid-cols-[0.38fr_0.62fr] lg:gap-9">
                {/* Información del proyecto */}
                <div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {infoItems.map((item) => {
                      const ItemIcon = item.icon;

                      return (
                        <article
                          key={item.label}
                          className={`
                            flex
                            min-h-[76px]
                            items-start
                            gap-3
                            rounded-xl
                            border
                            border-white/10
                            bg-white/[0.025]
                            p-4
                            transition
                            duration-300
                            ${theme.accentHoverBorder}
                            ${theme.accentHoverSoft}
                          `}
                        >
                          <div
                            className={`
                              flex
                              h-10
                              w-10
                              shrink-0
                              items-center
                              justify-center
                              rounded-lg
                              border
                              ${theme.accentBorder}
                              ${theme.accentSoft}
                              ${theme.accentText}
                            `}
                          >
                            <ItemIcon size={18} strokeWidth={1.8} />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
                              {item.label}
                            </p>

                            <p className="mt-1 text-sm font-semibold leading-5 text-slate-200">
                              {item.value}
                            </p>
                          </div>
                        </article>
                      );
                    })}

                    {project.website && (
                      <article
                        className={`
                          flex
                          min-h-[76px]
                          items-start
                          gap-3
                          rounded-xl
                          border
                          border-white/10
                          bg-white/[0.025]
                          p-4
                          transition
                          duration-300
                          sm:col-span-2
                          ${theme.accentHoverBorder}
                          ${theme.accentHoverSoft}
                        `}
                      >
                        <div
                          className={`
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-lg
                            border
                            ${theme.accentBorder}
                            ${theme.accentSoft}
                            ${theme.accentText}
                          `}
                        >
                          <ExternalLink size={18} strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
                            {labels.website}
                          </p>

                          <a
                            href={project.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`
                              mt-1
                              inline-flex
                              items-center
                              gap-2
                              break-all
                              text-sm
                              font-semibold
                              text-slate-200
                              transition
                              ${theme.accentLinkHover}
                            `}
                          >
                            {project.website.replace(/^https?:\/\//, "")}
                            <ExternalLink size={13} />
                          </a>
                        </div>
                      </article>
                    )}
                  </div>
                </div>

                {/* Descripción + highlights */}
                <div className="lg:border-l lg:border-white/10 lg:pl-9">
                  <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-[15px]">
                    {project.overview?.[locale]}
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-3">
                    {project.highlights?.map((highlight, index) => (
                      <FadeIn
                        key={`${highlight.title[locale]}-${index}`}
                        delay={index * 0.08}
                      >
                        <article className="group h-full">
                          <div
                            className={`
                              flex
                              h-10
                              w-10
                              items-center
                              justify-center
                              rounded-lg
                              border
                              ${theme.accentBorder}
                              ${theme.accentSoft}
                              ${theme.accentText}
                              transition
                              duration-300
                              group-hover:scale-105
                            `}
                          >
                            <span className="text-sm font-black">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>

                          <h3 className="mt-3 text-base font-black leading-5 text-white sm:text-[17px]">
                            {highlight.title[locale]}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-400">
                            {highlight.description[locale]}
                          </p>
                        </article>
                      </FadeIn>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}