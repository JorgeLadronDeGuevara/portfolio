"use client";

import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Rocket,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { useLanguage } from "@/hooks/useLanguage";

const featureIcons = [Code2, Users, Target, Rocket];
const metricIcons = [BriefcaseBusiness, Sparkles, Users, GraduationCap];
const featureStyles = [
  "border-blue-500/40 bg-blue-500/10 text-blue-400",
  "border-violet-500/40 bg-violet-500/10 text-violet-400",
  "border-cyan-500/40 bg-cyan-500/10 text-cyan-400",
  "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
];

const metricStyles = [
  "border-blue-500/40 bg-blue-500/10 text-blue-400",
  "border-violet-500/40 bg-violet-500/10 text-violet-400",
  "border-cyan-500/40 bg-cyan-500/10 text-cyan-400",
  "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
];

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative border-y border-white/10 py-12 lg:py-16">
      <Container>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-4 backdrop-blur lg:p-7">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <FadeIn>
                <p className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-blue-400">
                  <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_18px_rgba(59,130,246,0.9)]" />
                  {t.about.label}
                </p>

                <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-white lg:text-5xl">
                  {t.about.titleLine1} <br />
                  {t.about.titleLine2}{" "}
                  <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                    {t.about.titleHighlight}
                  </span>
                </h2>

                <div className="mt-5 h-[2px] w-20 bg-gradient-to-r from-blue-500 to-violet-500">
                  <span className="ml-24 block h-2 w-2 -translate-y-[3px] rounded-full bg-violet-500" />
                </div>

                <div className="mt-5 space-y-3 text-sm leading-6 text-slate-300 lg:text-[15px]">
                  {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.15}>
                <div className="
                  mt-5
                  rounded-3xl
                  border
                  border-white/10
                  bg-[#081120]/80
                  p-4
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-500/40
                  hover:bg-blue-500/10
                  hover:shadow-[0_0_35px_rgba(59,130,246,0.10)]
                ">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                      <GraduationCap size={26} />
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-blue-400">
                        {t.about.educationLabel}
                      </p>
                      <h3 className="mt-2 text-lg font-black text-white lg:text-xl">
                        {t.about.educationUniversity}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {t.about.educationDegree}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-blue-400">
                        2020 — 2025
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
              {t.about.features.map((feature, index) => {
                const Icon = featureIcons[index];

                return (
                  <FadeIn key={feature.title} delay={0.12 * (index + 1)}>
                    <div
                      className="
                        h-full
                        rounded-3xl
                        border
                        border-white/10
                        bg-[#081120]/80
                        p-4
                        transition
                        duration-300
                        hover:-translate-y-1
                        hover:border-blue-500/40
                        hover:bg-blue-500/10
                        hover:shadow-[0_0_35px_rgba(59,130,246,0.10)]
                      "
                    >
                      <div
                        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full border ${featureStyles[index]}`}
                      >
                        <Icon size={22} />
                      </div>

                      <h3 className="text-lg font-black text-white">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {feature.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.metrics.map((metric, index) => {
              const Icon = metricIcons[index];

              return (
                <FadeIn key={metric.label} delay={0.2 + index * 0.1}>
                  <div className="
                    h-full
                    rounded-3xl
                    border
                    border-white/10
                    bg-[#081120]/80
                    p-4
                    text-center
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-blue-500/40
                    hover:bg-blue-500/10
                    hover:shadow-[0_0_35px_rgba(59,130,246,0.10)]
                  ">
                    <div
                      className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border ${metricStyles[index]}`}
                    >
                      <Icon size={22} />
                    </div>

                    <p className="text-3xl font-black text-white">
                      {metric.value}
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}