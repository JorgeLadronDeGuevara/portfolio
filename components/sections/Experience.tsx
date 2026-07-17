"use client";

import {
  Braces,
  Gauge,
  Lightbulb,
  Puzzle,
  ShieldCheck,
  Users,
} from "lucide-react";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { useLanguage } from "@/hooks/useLanguage";

type PrincipleStyle = {
  icon: typeof Braces;
  cardStyle: string;
  iconStyle: string;
  numberStyle: string;
  lineStyle: string;
  hoverStyle: string;
};

const principleStyles: PrincipleStyle[] = [
  {
    icon: Braces,
    cardStyle:
      "border-blue-500/40 bg-gradient-to-br from-blue-500/[0.08] via-[#07101d]/95 to-[#07101d]",
    iconStyle:
      "border-blue-500/60 bg-blue-500/10 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.12)]",
    numberStyle: "text-blue-400",
    lineStyle: "from-blue-400 to-cyan-400",
    hoverStyle:
      "hover:border-blue-400/70 hover:shadow-[0_20px_60px_rgba(59,130,246,0.12)]",
  },
  {
    icon: Users,
    cardStyle:
      "border-cyan-500/35 bg-gradient-to-br from-cyan-500/[0.07] via-[#07131b]/95 to-[#07101d]",
    iconStyle:
      "border-cyan-500/60 bg-cyan-500/10 text-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.12)]",
    numberStyle: "text-cyan-400",
    lineStyle: "from-cyan-400 to-teal-400",
    hoverStyle:
      "hover:border-cyan-400/70 hover:shadow-[0_20px_60px_rgba(6,182,212,0.12)]",
  },
  {
    icon: Gauge,
    cardStyle:
      "border-violet-500/40 bg-gradient-to-br from-violet-500/[0.08] via-[#0d0b1d]/95 to-[#090b18]",
    iconStyle:
      "border-violet-500/60 bg-violet-500/10 text-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.14)]",
    numberStyle: "text-violet-400",
    lineStyle: "from-violet-400 to-purple-500",
    hoverStyle:
      "hover:border-violet-400/70 hover:shadow-[0_20px_60px_rgba(139,92,246,0.14)]",
  },
  {
    icon: ShieldCheck,
    cardStyle:
      "border-teal-500/35 bg-gradient-to-br from-teal-500/[0.07] via-[#07131a]/95 to-[#07101d]",
    iconStyle:
      "border-teal-500/60 bg-teal-500/10 text-teal-400 shadow-[0_0_30px_rgba(20,184,166,0.12)]",
    numberStyle: "text-teal-400",
    lineStyle: "from-teal-400 to-cyan-400",
    hoverStyle:
      "hover:border-teal-400/70 hover:shadow-[0_20px_60px_rgba(20,184,166,0.12)]",
  },
  {
    icon: Puzzle,
    cardStyle:
      "border-purple-500/35 bg-gradient-to-br from-purple-500/[0.08] via-[#0d0b1d]/95 to-[#090b18]",
    iconStyle:
      "border-purple-500/60 bg-purple-500/10 text-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.14)]",
    numberStyle: "text-purple-400",
    lineStyle: "from-purple-400 to-violet-500",
    hoverStyle:
      "hover:border-purple-400/70 hover:shadow-[0_20px_60px_rgba(168,85,247,0.14)]",
  },
  {
    icon: Lightbulb,
    cardStyle:
      "border-blue-500/35 bg-gradient-to-br from-blue-500/[0.07] via-[#07101d]/95 to-[#080b16]",
    iconStyle:
      "border-blue-500/60 bg-blue-500/10 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.12)]",
    numberStyle: "text-blue-400",
    lineStyle: "from-blue-400 to-violet-400",
    hoverStyle:
      "hover:border-blue-400/70 hover:shadow-[0_20px_60px_rgba(59,130,246,0.12)]",
  },
];

export default function Experience() {
  const { t } = useLanguage();

  const principles = t.principles.items.map((item, index) => ({
    ...item,
    ...principleStyles[index],
  }));

  return (
    <section
      id="principles"
      className="relative overflow-hidden border-y border-white/10 py-14 sm:py-16"
    >
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute left-0 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-blue-500/[0.05] blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[420px] w-[420px] rounded-full bg-violet-500/[0.05] blur-[150px]" />

      <Container>
        {/* Encabezado */}
        <FadeIn>
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-blue-500" />
              <span className="h-2 w-2 rounded-full bg-blue-500" />

              <p className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-xs font-bold uppercase tracking-[0.28em] text-transparent sm:text-sm">
                {t.principles.label}
              </p>

              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-transparent" />
            </div>

            <h2 className="mt-3 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              {t.principles.titleLine1}{" "}
              <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                {t.principles.titleHighlight}
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              {t.principles.description}
            </p>

            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-blue-500" />

              <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.8)]" />

              <span className="h-px w-8 bg-gradient-to-r from-blue-500 to-violet-500" />

              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            </div>
          </div>
        </FadeIn>

        {/* Principios */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {principles.map((principle, index) => {
            const PrincipleIcon = principle.icon;

            return (
              <FadeIn key={principle.number} delay={index * 0.08}>
                <article
                  className={`
                    group
                    relative
                    flex
                    h-full
                    min-h-[220px]
                    flex-col
                    overflow-hidden
                    rounded-[1.6rem]
                    border
                    p-5
                    transition-all
                    duration-500
                    hover:-translate-y-1
                    sm:p-6
                    lg:min-h-[235px]
                    ${principle.cardStyle}
                    ${principle.hoverStyle}
                  `}
                >
                  {/* Resplandor */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-white/[0.025] blur-3xl" />

                  <div className="relative flex items-start justify-between gap-4">
                    <div
                      className={`
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-full
                        border
                        transition-transform
                        duration-300
                        group-hover:scale-105
                        ${principle.iconStyle}
                      `}
                    >
                      <PrincipleIcon size={28} strokeWidth={1.8} />
                    </div>

                    <span
                      className={`
                        text-2xl
                        font-black
                        ${principle.numberStyle}
                      `}
                    >
                      {principle.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[22px] font-black text-white sm:text-2xl">
                    {principle.title}
                  </h3>

                  <div
                    className={`
                      mt-3
                      h-[2px]
                      w-14
                      bg-gradient-to-r
                      ${principle.lineStyle}
                    `}
                  />

                  <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-[15px]">
                    {principle.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {/* Mensaje final */}
        <FadeIn delay={0.18}>
          <div className="relative mt-4 overflow-hidden rounded-[1.5rem] border border-violet-500/40 bg-gradient-to-r from-violet-500/[0.08] via-blue-500/[0.04] to-blue-500/[0.08] px-6 py-4 sm:px-8">
            <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-48 bg-[radial-gradient(circle,rgba(99,102,241,0.28)_1px,transparent_1px)] [background-size:12px_12px] [mask-image:linear-gradient(to_left,black,transparent)]" />

            <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-violet-500/60 bg-violet-500/10 text-violet-400">
                <Lightbulb size={23} />
              </div>

              <p className="text-sm leading-6 text-slate-300 sm:text-base">
                {t.principles.footer}{" "}
                <span className="font-bold text-blue-400">
                  {t.principles.footerHighlight}
                </span>
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}