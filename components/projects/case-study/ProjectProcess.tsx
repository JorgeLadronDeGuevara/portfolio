"use client";

import {
  CheckCircle2,
  Code2,
  LayoutTemplate,
  Lightbulb,
  Rocket,
  Search,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectProcessProps = {
  project: Project;
  locale: Locale;
};

const processIcons = [
  Search,
  Lightbulb,
  LayoutTemplate,
  Code2,
  CheckCircle2,
  Rocket,
];

export default function ProjectProcess({
  project,
  locale,
}: ProjectProcessProps) {
  const labels =
    locale === "es"
      ? {
          title: "Mi proceso de desarrollo",
          empty:
            "El proceso de desarrollo de este proyecto estará disponible próximamente.",
        }
      : {
          title: "My development process",
          empty:
            "The development process for this project will be available soon.",
        };

  const process = project.process ?? [];
  const theme = getProjectTheme(project.theme);

  return (
    <section className="relative py-3">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#07101b]/90 shadow-[0_28px_80px_rgba(0,0,0,0.24)]">
            {/* Luz ambiental */}
            <div
              className={`
                pointer-events-none
                absolute
                left-1/2
                top-0
                h-52
                w-[70%]
                -translate-x-1/2
                rounded-full
                ${theme.accentGlow}
                opacity-20
                blur-[100px]
              `}
            />

            <div className="relative p-5 sm:p-6 lg:p-7">
              {/* Encabezado */}
              <div>
                <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
                  {labels.title}
                </h2>

                <div
                  className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
                />
              </div>

              {process.length > 0 ? (
                <div className="relative mt-6">
                  {/* Línea horizontal */}
                  <div
                    className={`
                      pointer-events-none
                      absolute
                      left-[12.5%]
                      right-[12.5%]
                      top-6
                      z-0
                      hidden
                      h-px
                      bg-gradient-to-r
                      from-transparent
                      ${theme.accentLine}
                      to-transparent
                      lg:block
                    `}
                  />

                  <div
                    className="
                      grid
                      gap-5
                      sm:grid-cols-2
                      lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]
                      lg:gap-6
                    "
                  >
                    {process.map((step, index) => {
                      const StepIcon =
                        processIcons[index % processIcons.length];

                      return (
                        <FadeIn
                          key={`${step.title[locale]}-${index}`}
                          delay={index * 0.08}
                        >
                          <article className="group relative h-full text-center">
                            <div
                              className={`
                                relative
                                z-10
                                mx-auto
                                flex
                                h-12
                                w-12
                                items-center
                                justify-center
                                rounded-full
                                border
                                bg-[#12101d]
                                ${theme.accentBorder}
                                ${theme.accentText}
                                shadow-[0_0_26px_rgba(0,0,0,0.18)]
                                transition
                                duration-300
                                group-hover:scale-105
                                ${theme.accentHoverBorder}
                              `}
                            >
                              <StepIcon size={19} strokeWidth={1.8} />
                            </div>

                            <div className="mt-3">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-[0.2em] ${theme.accentText}`}
                              >
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <h3 className="mx-auto mt-1.5 max-w-[190px] text-[15px] font-black leading-5 text-white sm:text-base">
                                {step.title[locale]}
                              </h3>

                              <p className="mx-auto mt-2 max-w-[220px] text-[13px] leading-5 text-slate-400 sm:text-sm">
                                {step.description[locale]}
                              </p>
                            </div>
                          </article>
                        </FadeIn>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="mt-5 text-sm text-slate-500">
                  {labels.empty}
                </p>
              )}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}