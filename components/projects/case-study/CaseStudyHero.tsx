"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Images,
  Sparkles,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { getProjectTheme } from "@/config/projectTheme";

type CaseStudyHeroProps = {
  project: Project;
  locale: Locale;
};

const stackColors: Record<string, string> = {
  "Next.js": "text-white",
  React: "text-cyan-400",
  TypeScript: "text-blue-400",
  JavaScript: "text-yellow-400",
  "Tailwind CSS": "text-cyan-400",
  Firebase: "text-amber-400",
  Electron: "text-cyan-300",
  SQLite: "text-blue-400",
  "Node.js": "text-green-400",
  Prisma: "text-white",
  PostgreSQL: "text-blue-300",
};

export default function CaseStudyHero({
  project,
  locale,
}: CaseStudyHeroProps) {
  const labels =
    locale === "es"
      ? {
          projects: "Proyectos",
          featured: "Proyecto destacado",
          visitWebsite: "Visitar sitio web",
          viewGallery: "Ver galería",
          technologies: "Tecnologías",
          imageAlt: `Vista previa de ${project.title[locale]}`,
        }
      : {
          projects: "Projects",
          featured: "Featured project",
          visitWebsite: "Visit website",
          viewGallery: "View gallery",
          technologies: "Technologies",
          imageAlt: `${project.title[locale]} preview`,
        };

  const desktopImage = project.heroMockup ?? project.desktopImage;

  const theme = getProjectTheme(project.theme);

  const isLongTitle = project.title[locale].length > 24;

  return (
    <section className="relative overflow-hidden pb-8 pt-8 sm:pt-10 lg:pb-10 lg:pt-12">
      {/* Fondo ambiental */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[#030711]" />

      <div className="pointer-events-none absolute -right-44 top-16 -z-10 h-[520px] w-[520px] rounded-full bg-fuchsia-500/[0.13] blur-[150px]" />

      <div className="pointer-events-none absolute left-[42%] top-20 -z-10 h-[440px] w-[440px] rounded-full bg-blue-500/[0.08] blur-[150px]" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-violet-500/[0.04] to-transparent" />

      <Container>
        {/* Breadcrumb */}
        <FadeIn>
          <nav
            aria-label={
              locale === "es"
                ? "Navegación del proyecto"
                : "Project navigation"
            }
            className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm"
          >
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 transition-colors hover:text-blue-400"
            >
              <ArrowLeft size={15} />
              {labels.projects}
            </Link>

            <span className="text-slate-700">/</span>

            <span className="text-slate-300">
              {project.title[locale]}
            </span>
          </nav>
        </FadeIn>

        <div className="mt-5 grid items-start gap-8 lg:mt-6 lg:grid-cols-[0.86fr_1.14fr] lg:gap-10 xl:gap-12">
          {/* Contenido */}
          <FadeIn>
            <div className="relative z-20">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/[0.08] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300 sm:text-xs">
                <Sparkles size={14} />
                {project.featured
                  ? labels.featured
                  : project.type[locale]}
              </div>

              <h1
                className={`
                  mt-5
                  max-w-xl
                  font-black
                  leading-[0.98]
                  tracking-tight
                  text-white
                  ${
                    isLongTitle
                      ? "text-4xl sm:text-5xl lg:text-[52px] xl:text-[56px]"
                      : "text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px]"
                  }
                `}
              >
                {project.title[locale]}
              </h1>

              <p className="mt-4 text-sm font-semibold text-slate-200 sm:text-base">
                {project.type[locale]}
              </p>

              <p className="mt-4 max-w-xl text-base leading-7 text-slate-400 sm:text-[17px] sm:leading-8">
                {project.shortDescription[locale]}
              </p>

              {/* Botones */}
              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      inline-flex
                      items-center
                      gap-2
                      rounded-xl
                      bg-gradient-to-r
                      ${theme.accent}
                      px-5
                      py-3.5
                      text-sm
                      font-bold
                      text-white
                      shadow-[0_14px_40px_rgba(0,0,0,0.24)]
                      transition
                      duration-300
                      hover:-translate-y-0.5
                      hover:shadow-[0_18px_50px_rgba(0,0,0,0.34)]
                    `}
                  >
                    {labels.visitWebsite}
                    <ExternalLink size={16} />
                  </a>
                )}

                <a
                  href="#gallery"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-white/15
                    bg-white/[0.025]
                    px-5
                    py-3.5
                    text-sm
                    font-bold
                    text-white
                    transition
                    duration-300
                    hover:border-white/30
                    hover:bg-white/[0.07]
                  "
                >
                  {labels.viewGallery}
                  <Images size={16} />
                </a>
              </div>

              {/* Stack */}
              <div className="mt-7">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${theme.accentDot}`}
                  />

                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500 sm:text-xs">
                    {labels.technologies}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-lg
                        border
                        border-white/10
                        bg-white/[0.035]
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        text-slate-200
                        backdrop-blur
                      "
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-current ${
                          stackColors[technology] ?? "text-violet-400"
                        }`}
                      />

                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Mockups */}
          <FadeIn delay={0.12}>
            <div className="relative mx-auto min-h-[320px] w-full max-w-[740px] self-start sm:min-h-[430px] lg:min-h-[500px]">
              {/* Resplandor principal */}
              <div
                className={`
                  pointer-events-none
                  absolute
                  left-1/2
                  top-1/2
                  h-[260px]
                  w-[90%]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  ${theme.accentGlow}
                  blur-[90px]
                  sm:h-[320px]
                  lg:blur-[120px]
                `}
              />

              {/* Líneas decorativas */}
              <div className="pointer-events-none absolute left-[8%] top-[16%] h-px w-[42%] bg-gradient-to-r from-transparent via-blue-500/35 to-transparent" />

              <div
                className={`
                  pointer-events-none
                  absolute
                  bottom-[15%]
                  right-[7%]
                  h-px
                  w-[36%]
                  bg-gradient-to-r
                  from-transparent
                  ${theme.accentLine}
                  to-transparent
                `}
              />

              {/* Laptop */}
              <div className="absolute left-1/2 top-[45%] z-10 w-[92%] max-w-[660px] -translate-x-1/2 -translate-y-1/2">
                <div className="relative rounded-[1rem] border border-white/20 bg-[#151515] p-[5px] shadow-[0_35px_90px_rgba(0,0,0,0.55)] sm:rounded-[1.25rem] sm:p-[7px]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[0.75rem] bg-black sm:rounded-[0.95rem]">
                    <Image
                      src={desktopImage}
                      alt={labels.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 660px"
                      className="object-cover object-top"
                    />
                  </div>

                  <span className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/20" />
                </div>

                {/* Base del portátil */}
                <div className="relative mx-auto h-3 w-[108%] -translate-x-[4%] rounded-b-[50%] bg-gradient-to-b from-[#b8b8b8] via-[#6d6d6d] to-[#252525] shadow-[0_12px_25px_rgba(0,0,0,0.45)] sm:h-4">
                  <div className="absolute left-1/2 top-0 h-1.5 w-[15%] -translate-x-1/2 rounded-b-lg bg-black/35" />
                </div>
              </div>

              {/* Móvil */}
              {project.mobileImage && (
                <div className="absolute bottom-[4%] right-[2%] z-30 w-[24%] min-w-[92px] max-w-[165px] rotate-[1deg] sm:right-[1%] lg:right-[-1%]">
                  <div className="relative rounded-[1.5rem] border border-white/25 bg-[#111] p-[4px] shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:rounded-[2rem] sm:p-[6px]">
                    <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.25rem] bg-black sm:rounded-[1.6rem]">
                      <Image
                        src={project.mobileImage}
                        alt={`${labels.imageAlt} mobile`}
                        fill
                        sizes="(max-width: 640px) 24vw, 165px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="absolute left-1/2 top-2 h-1.5 w-[28%] -translate-x-1/2 rounded-full bg-black sm:top-3 sm:h-2" />
                  </div>
                </div>
              )}

              {/* Mini indicador */}
              <div className="absolute bottom-[2%] left-[5%] hidden items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-xs text-slate-400 backdrop-blur sm:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                {project.status[locale]}
                <ArrowUpRight size={13} />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}