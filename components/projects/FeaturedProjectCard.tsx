"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { ArrowUpRight, Globe2, Sparkles } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { techIcons } from "@/config/techIcons";

export default function FeaturedProjectCard({
  project,
}: {
  project: Project;
}) {
    const { t, language } = useLanguage();
    const featuredImage =
      project.featuredImage ??
      project.heroMockup ??
      project.desktopImage;
    return (
      <article
        className="
          relative
          min-h-[620px]
          overflow-visible
          rounded-[1.35rem]
          border border-violet-400/35
          bg-[#080d16]
          shadow-[0_30px_80px_rgba(0,0,0,0.35)]
          lg:min-h-[410px]
        "
      >
        {/* Resplandor general */}
        <div className="pointer-events-none absolute -right-24 -top-28 h-[380px] w-[380px] rounded-full bg-pink-500/15 blur-[130px]" />

        <div className="grid min-h-[inherit] lg:grid-cols-[0.36fr_0.64fr]">
          {/* Contenido izquierdo */}
          <div
            className="
              relative
              z-20
              flex
              flex-col
              justify-center
              px-7
              py-9
              sm:px-10
              lg:px-10
              lg:py-8
            "
          >
            <div
              className="
                mb-4
                inline-flex
                w-fit
                items-center
                gap-2
                rounded-full
                bg-violet-500/15
                px-3.5
                py-2
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.14em]
                text-violet-300
              "
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.work.featuredProject}
            </div>

            <h3 className="text-3xl font-semibold tracking-tight text-white">
              {project.title[language]}
            </h3>

            <p className="mt-3 max-w-[330px] text-[15px] leading-6 text-white/65">
              {project.shortDescription[language]}
            </p>

            <div className="mt-4 flex max-w-[450px] flex-wrap gap-2">
              {project.stack.slice(0, 4).map((tech) => {
                const techData = techIcons[tech as keyof typeof techIcons];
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
                      px-3
                      py-2
                      text-xs
                      font-medium
                      text-white/80
                    "
                  >
                    {TechIcon && (
                      <TechIcon
                        className="h-4 w-4 shrink-0"
                        style={{ color: techData.color }}
                      />
                    )}

                    {tech}
                  </span>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-6">
              <Link
                href={`/work/${project.slug}`}
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-medium
                  text-cyan-400
                  transition
                  hover:text-white
                "
              >
                {t.work.viewProject}

                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>

              {project.liveUrl && (
                <>
                  <span className="hidden h-5 w-px bg-white/15 sm:block" />

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      group
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      font-medium
                      text-violet-300
                      transition
                      hover:text-white
                    "
                  >
                    {t.work.liveSite}

                    <Globe2 className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Área visual */}
          <div className="relative -mt-16 min-h-[320px] overflow-visible lg:mt-0 lg:min-h-full">
            
            <div className="pointer-events-none absolute right-[4%] top-[5%] h-[250px] w-[65%] rounded-full bg-fuchsia-500/20 blur-[100px]" />

            {featuredImage && (
              <div
                className="
                  absolute
                  inset-0
                  z-10
                  origin-bottom
                  translate-x-[3%]
                  scale-[1.08]
                  sm:scale-[1.12]
                  lg:-left-16
                  lg:-top-10
                  lg:translate-x-0
                  lg:translate-y-[8%]
                  lg:scale-[1.20]
                "
              >
                <Image
                  src={featuredImage}
                  alt={`${project.title[language]} ${t.work.responsiveMockup}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className="object-contain object-bottom"
                />
              </div>
            )}
          </div>
        </div>
      </article>
    );
}