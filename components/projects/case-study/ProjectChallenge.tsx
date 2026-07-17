"use client";

import {
  CheckCircle2,
  Target,
  Lightbulb,
  Rocket,
  Sparkles,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectChallengeProps = {
  project: Project;
  locale: Locale;
};

const goalIcons = [
  Target,
  Sparkles,
  Rocket,
  CheckCircle2,
  Lightbulb,
];

export default function ProjectChallenge({
  project,
  locale,
}: ProjectChallengeProps) {
  const labels =
    locale === "es"
      ? {
          scope: "Alcance del proyecto",
          goals: "Objetivos",
          emptyGoals:
            "Los objetivos de este proyecto estarán disponibles próximamente.",
        }
      : {
          scope: "Project scope",
          goals: "Goals",
          emptyGoals:
            "The goals for this project will be available soon.",
        };

  const goals = project.goals ?? [];
  const theme = getProjectTheme(project.theme);

  return (
    <section className="relative py-4">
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
              shadow-[0_28px_80px_rgba(0,0,0,0.24)]
            "
          >
            {/* Luces ambientales */}
            <div
              className={`pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full ${theme.accentGlow} opacity-20 blur-[110px]`}
            />

            <div
              className={`pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full ${theme.accentGlow} opacity-10 blur-[110px]`}
            />

            <div className="relative grid lg:grid-cols-[0.38fr_0.62fr]">
              {/* Alcance del proyecto */}
              <div className="p-5 sm:p-7 lg:border-r lg:border-white/10 lg:p-8">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
                    {labels.scope}
                  </h2>

                  <div
                    className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
                  />
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-[15px]">
                  {project.overview?.[locale]}
                </p>

                <div className="mt-5 space-y-3">
                  {(project.features ?? []).slice(0, 4).map((feature, index) => (
                    <FadeIn
                      key={`${feature[locale]}-${index}`}
                      delay={index * 0.06}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`
                            flex
                            h-7
                            w-7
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
                          <CheckCircle2 size={14} strokeWidth={2} />
                        </div>

                        <p className="text-sm font-medium text-slate-300">
                          {feature[locale]}
                        </p>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>

              {/* Objetivos */}
              <div className="border-t border-white/10 p-5 sm:p-7 lg:border-t-0 lg:p-8">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
                    {labels.goals}
                  </h2>

                  <div
                    className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
                  />
                </div>

                {goals.length > 0 ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {goals.map((goal, index) => {
                      const GoalIcon =
                        goalIcons[index % goalIcons.length];

                      return (
                        <FadeIn
                          key={`${goal.title[locale]}-${index}`}
                          delay={index * 0.08}
                        >
                          <article
                            className={`
                              group
                              flex
                              h-full
                              min-h-[118px]
                              items-start
                              gap-3
                              rounded-xl
                              border
                              border-white/10
                              bg-white/[0.025]
                              p-4
                              transition
                              duration-300
                              hover:-translate-y-1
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
                                transition
                                duration-300
                                group-hover:scale-105
                              `}
                            >
                              <GoalIcon size={18} strokeWidth={1.8} />
                            </div>

                            <div>
                              <h3 className="text-sm font-black leading-5 text-white">
                                {goal.title[locale]}
                              </h3>

                              <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                                {goal.description[locale]}
                              </p>
                            </div>
                          </article>
                        </FadeIn>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-slate-500">
                    {labels.emptyGoals}
                  </p>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}