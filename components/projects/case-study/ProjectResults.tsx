"use client";

import {
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectResultsProps = {
  project: Project;
  locale: Locale;
};

const challengeIcons = [Wrench, ShieldCheck, Sparkles];

export default function ProjectResults({
  project,
  locale,
}: ProjectResultsProps) {
  const labels =
    locale === "es"
      ? {
          challenges: "Retos y soluciones",
          results: "Resultados",
          learning: "Lo que aprendí",
          noChallenges:
            "Los retos y soluciones estarán disponibles próximamente.",
          noResults:
            "Los resultados de este proyecto estarán disponibles próximamente.",
          noLearning:
            "Los aprendizajes de este proyecto estarán disponibles próximamente.",
        }
      : {
          challenges: "Challenges and solutions",
          results: "Results",
          learning: "What I learned",
          noChallenges:
            "The challenges and solutions will be available soon.",
          noResults:
            "The project results will be available soon.",
          noLearning:
            "The project learnings will be available soon.",
        };

  const challenges = project.challenges ?? [];
  const results = project.results ?? [];
  const theme = getProjectTheme(project.theme);

  return (
    <section className="relative py-3">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#07101b]/90 shadow-[0_28px_80px_rgba(0,0,0,0.24)]">
            {/* Luces ambientales */}
            <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-500/[0.04] blur-[110px]" />

            <div
              className={`pointer-events-none absolute right-[20%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full ${theme.accentGlow} opacity-25 blur-[110px]`}
            />

            <div className="relative grid lg:grid-cols-3">
              {/* Retos y soluciones */}
              <div className="p-5 sm:p-6 lg:p-7">
                <SectionHeading
                  title={labels.challenges}
                  accent={theme.accent}
                />

                {challenges.length > 0 ? (
                  <div className="mt-5 space-y-5">
                    {challenges.map((challenge, index) => {
                      const ChallengeIcon =
                        challengeIcons[index % challengeIcons.length];

                      return (
                        <article
                          key={`${challenge.title[locale]}-${index}`}
                          className="flex items-start gap-3"
                        >
                          <div
                            className={`
                              flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border
                              ${theme.accentBorder}
                              ${theme.accentSoft}
                              ${theme.accentText}
                            `}
                          >
                            <ChallengeIcon size={17} strokeWidth={1.8} />
                          </div>

                          <div>
                            <h3 className="text-sm font-black text-white">
                              {challenge.title[locale]}
                            </h3>

                            <p className="mt-1.5 text-sm leading-6 text-slate-400">
                              {challenge.description[locale]}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-slate-500">
                    {labels.noChallenges}
                  </p>
                )}
              </div>

              {/* Resultados */}
              <div className="border-t border-white/10 p-5 sm:p-6 lg:border-l lg:border-t-0 lg:p-7">
                <SectionHeading
                  title={labels.results}
                  accent={theme.accent}
                />

                {results.length > 0 ? (
                  <div className="mt-6 space-y-6">
                    {results.map((result, index) => (
                      <article
                        key={`${result.title[locale]}-${index}`}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={18}
                          className={`mt-0.5 shrink-0 ${theme.accentText}`}
                        />

                        <div>
                          <h3 className="text-sm font-black text-white">
                            {result.title[locale]}
                          </h3>

                          <p className="mt-1 text-sm leading-6 text-slate-400">
                            {result.description[locale]}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-slate-500">
                    {labels.noResults}
                  </p>
                )}

              </div>

              {/* Aprendizaje */}
              <div className="border-t border-white/10 p-5 sm:p-6 lg:border-l lg:border-t-0 lg:p-7">
                <SectionHeading
                  title={labels.learning}
                  accent={theme.accent}
                />

                <div className="mt-5">
                  <div
                    className={`
                      flex h-10 w-10 items-center justify-center rounded-lg border
                      ${theme.accentBorder}
                      ${theme.accentSoft}
                      ${theme.accentText}
                    `}
                  >
                    <Lightbulb size={19} />
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {project.learning?.[locale] ?? labels.noLearning}
                  </p>

                  {project.learning?.[locale] && (
                    <div
                      className={`
                        mt-5 rounded-xl border p-4
                        ${theme.accentBorder}
                        ${theme.accentSoft}
                      `}
                    >
                      <p
                        className={`text-sm font-semibold leading-6 ${theme.accentText}`}
                      >
                        “
                        {locale === "es"
                          ? "Cada proyecto mejora no solo el resultado final, sino también el proceso para construirlo."
                          : "Every project improves not only the final result, but also the process used to build it."}
                        ”
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

type SectionHeadingProps = {
  title: string;
  accent: string;
};

function SectionHeading({
  title,
  accent,
}: SectionHeadingProps) {
  return (
    <div>
      <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
        {title}
      </h2>

      <div
        className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${accent}`}
      />
    </div>
  );
}