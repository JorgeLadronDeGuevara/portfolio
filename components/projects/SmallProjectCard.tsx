"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { ArrowUpRight, GraduationCap, Users } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

import { techIcons } from "@/config/techIcons";

export default function SmallProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { t, language } = useLanguage();

  const Icon = index === 0 ? GraduationCap : Users;

  const cardBorder =
    index === 0
      ? "border-emerald-400/45 hover:border-emerald-300/70"
      : "border-sky-400/45 hover:border-sky-300/70";

  const cardGlow =
    index === 0
      ? "shadow-[0_0_45px_rgba(52,211,153,0.05)]"
      : "shadow-[0_0_45px_rgba(56,189,248,0.05)]";

  const iconStyle =
    index === 0
      ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
      : "border-sky-400/20 bg-sky-500/10 text-sky-300";

  const linkStyle =
    index === 0
      ? "text-emerald-400 group-hover:text-emerald-300"
      : "text-sky-400 group-hover:text-sky-300";

  return (
    <article
      className={`
        group
        relative
        overflow-hidden
        rounded-[1.5rem]
        border
        bg-white/[0.03]
        p-5
        transition
        duration-300
        hover:-translate-y-1
        hover:bg-white/[0.05]
        md:h-[350px]
        ${cardBorder}
        ${cardGlow}
      `}
    >
      <div
        className="
          relative
          z-10
          grid
          h-full
          gap-5
          md:grid-cols-[0.9fr_1.1fr]
          md:items-stretch
        "
      >
        {/* Información */}
        <div className="relative z-20 flex h-full min-h-0 flex-col">
          <div
            className={`
              mb-3
              grid
              h-11
              w-11
              place-items-center
              rounded-xl
              border
              ${iconStyle}
            `}
          >
            <Icon className="h-5 w-5" />
          </div>

          <h3 className="text-xl font-semibold leading-[1.15] text-white lg:text-[22px]">
            {project.title[language]}
          </h3>

          <p className="mt-2 text-[13px] leading-5 text-white/60">
            {project.shortDescription[language]}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => {
              const techData =
                techIcons[tech as keyof typeof techIcons];

              const TechIcon = techData?.icon;

              return (
                <span
                  key={tech}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-md
                    border
                    border-white/10
                    bg-white/[0.06]
                    px-2
                    py-1
                    text-[11px]
                    text-white/75
                  "
                >
                  {TechIcon && (
                    <TechIcon
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: techData.color }}
                    />
                  )}

                  {tech}
                </span>
              );
            })}
          </div>

          <Link
            href={`/work/${project.slug}`}
            className={`
              mt-auto
              inline-flex
              items-center
              gap-2
              pt-3
              text-sm
              font-medium
              transition
              ${linkStyle}
            `}
          >
            {t.work.viewProject}

            <ArrowUpRight
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </Link>
        </div>

        {/* Captura del proyecto */}
        <div
          className="
            relative
            aspect-[4/3]
            w-full
            overflow-hidden
            rounded-xl
            border
            border-white/10
            bg-transparent
            shadow-[0_20px_50px_rgba(0,0,0,0.25)]
            md:h-full
            md:max-h-[250px]
            md:self-center
          "
        >
          <Image
            src={project.thumbnail}
            alt={`${project.title[language]} ${t.work.responsiveMockup}`}
            fill
            sizes="(max-width: 768px) 100vw, 38vw"
            className="
              object-contain
              object-center
              p-1
              transition-transform
              duration-500
              group-hover:scale-[1.02]
            "
          />
        </div>
      </div>
    </article>
  );
}