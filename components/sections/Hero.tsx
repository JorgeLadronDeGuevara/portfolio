"use client";

import { Code2, Download, Layers3, Monitor, Server } from "lucide-react";
import {
  SiElectron,
  SiNextdotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import BackgroundGrid from "@/components/ui/BackgroundGrid";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import { useLanguage } from "@/hooks/useLanguage";

export default function Hero() {
  const { t, language } = useLanguage();

  const developer = {
    name: siteConfig.name,
    role: t.hero.role,
    focus:
      language === "es"
        ? "Aplicaciones web y de escritorio"
        : "Web and desktop applications",
  };

  const resumePath =
    language === "es"
      ? "/cv/Jorge_Ladron_de_Guevara_CV_ES.pdf"
      : "/cv/Jorge-Ladron-de-Guevara-Resume-EN.pdf";

  const resumeFileName =
    language === "es"
      ? "Jorge-Ladron-De-Guevara-CV.pdf"
      : "Jorge-Ladron-De-Guevara-Resume.pdf";

  return (
    <section className="relative overflow-hidden pt-28">
      <BackgroundGrid />

      <Container>
        <div
          className="
            grid
            items-center
            gap-2
            sm:gap-4
            md:gap-10
            pb-12
            md:gap-10
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-14
            lg:pb-28
          "
        >
          <div>
            <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.35em] text-blue-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
              {t.hero.role}
            </p>

            <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[50px] xl:text-[54px]">
              {t.hero.titleLine1} <br />
              {t.hero.titleLine2} <br />
              {t.hero.titleLine3}{" "}
              <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <div className="mt-6 h-[2px] w-20 bg-gradient-to-r from-blue-500 to-violet-500">
              <span className="ml-24 block h-2 w-2 -translate-y-[3px] rounded-full bg-violet-500" />
            </div>

            <div className="mt-8 space-y-5 text-base text-slate-300">
              <p className="flex items-center gap-4">
                <Code2 size={20} className="text-blue-400" />
                {t.hero.feature1}
              </p>

              <p className="flex items-center gap-4">
                <Monitor size={20} className="text-blue-400" />
                {t.hero.feature2}
              </p>

              <p className="flex items-center gap-4">
                <Layers3 size={20} className="text-blue-400" />
                {t.hero.feature3}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <Button href="#work">{t.hero.viewCaseStudies}</Button>

              <a
                href={resumePath}
                download={resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {t.hero.downloadResume}
                <Download size={18} />
              </a>
            </div>

            <p className="mt-7 flex items-center gap-3 text-sm text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
              {t.hero.availability}
            </p>
          </div>

          <div
            className="
              relative
              mx-auto
              -mt-6
              sm:-mt-4
              md:mt-0
              min-h-[470px]
              w-full
              max-w-[390px]
              sm:min-h-[500px]
              sm:max-w-[430px]
              md:min-h-[520px]
              md:max-w-[470px]
              lg:mt-0
              lg:min-h-[560px]
              lg:max-w-none
            "
          >
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/20 sm:h-[340px] sm:w-[340px] md:h-[380px] md:w-[380px] lg:h-[460px] lg:w-[460px]" />

            <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/20 sm:h-[260px] sm:w-[260px] md:h-[290px] md:w-[290px] lg:h-[330px] lg:w-[330px]" />

            <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[65px] sm:h-[240px] sm:w-[240px] md:h-[270px] md:w-[270px] lg:h-[300px] lg:w-[300px] lg:blur-[90px]" />

            {/* Fotografía */}
            <div
              className="
                absolute
                left-1/2
                top-1/2
                z-10
                w-[225px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-[1.6rem]
                border
                border-white/10
                bg-white/[0.04]
                p-3
                shadow-2xl
                backdrop-blur
                sm:w-[245px]
                md:w-[265px]
                lg:w-[320px]
                lg:rounded-[2rem]
                lg:p-5
                xl:w-[350px]
              "
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_50%_25%,rgba(37,99,235,0.5),transparent_40%),linear-gradient(135deg,#111827,#020617)]">
                <Image
                  src="/profile/jorge.png"
                  alt={developer.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 420px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Nombre y rol en móvil y tablet */}
            <div
              className="
                absolute
                bottom-2
                left-1/2
                z-30
                w-max
                max-w-[90%]
                -translate-x-1/2
                rounded-2xl
                border
                border-blue-400/20
                bg-[#080d1a]/95
                px-5
                py-3
                text-center
                shadow-[0_18px_45px_rgba(0,0,0,0.42)]
                backdrop-blur-xl
                sm:bottom-3
                md:bottom-4
                lg:hidden
              "
            >
              <p className="whitespace-nowrap text-sm font-bold text-white sm:text-base">
                {developer.name}
              </p>

              <p className="mt-1 whitespace-nowrap text-[11px] text-slate-400 sm:text-xs">
                {developer.role}
              </p>
            </div>

            {/* Tarjeta developer.ts en escritorio */}
            <div
              className="
                absolute
                right-14
                z-30
                hidden
                w-[305px]
                overflow-hidden
                rounded-2xl
                border
                border-blue-400/20
                bg-[#080d1a]/95
                shadow-[0_24px_70px_rgba(0,0,0,0.45)]
                backdrop-blur-xl
                lg:-bottom-10
                lg:block
                xl:-bottom-14
                xl:right-10
              "
            >
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                <span className="ml-auto text-[10px] text-slate-500">
                  developer.ts
                </span>
              </div>

              <div className="space-y-1 whitespace-nowrap px-4 py-4 font-mono text-[11px] leading-5">
                <p>
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-blue-300">developer</span>{" "}
                  <span className="text-slate-400">= {"{"}</span>
                </p>

                <p className="pl-3">
                  <span className="text-cyan-300">name</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-emerald-300">
                    &quot;{developer.name}&quot;
                  </span>
                  <span className="text-slate-400">,</span>
                </p>

                <p className="pl-3">
                  <span className="text-cyan-300">role</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-emerald-300">
                    &quot;{developer.role}&quot;
                  </span>
                  <span className="text-slate-400">,</span>
                </p>

                <p className="pl-3">
                  <span className="text-cyan-300">focus</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-emerald-300">
                    &quot;{developer.focus}&quot;
                  </span>
                  <span className="text-slate-400">,</span>
                </p>

                <p className="text-slate-400">{"};"}</p>
              </div>
            </div>

            {/* Next.js */}
            <div className="absolute left-0 top-24 z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1020]/90 px-3 py-3 text-xs font-bold text-white shadow-xl backdrop-blur sm:left-3 sm:top-24 md:left-6 md:top-24 lg:left-12 lg:top-32 lg:gap-3 lg:rounded-2xl lg:px-5 lg:py-4 lg:text-sm">
              <SiNextdotjs size={22} className="text-white" />
              Next.js
            </div>

            {/* React */}
            <div className="absolute -left-2 top-[160px] z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1020]/90 px-3 py-3 text-xs font-bold text-white shadow-xl backdrop-blur sm:left-0 sm:top-[168px] md:left-3 md:top-[174px] lg:left-8 lg:top-52 lg:gap-3 lg:rounded-2xl lg:px-5 lg:py-4 lg:text-sm">
              <SiReact size={22} className="text-cyan-400" />
              React
            </div>

            {/* TypeScript */}
            <div className="absolute -left-3 top-[230px] z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1020]/90 px-3 py-3 text-xs font-bold text-white shadow-xl backdrop-blur sm:left-0 sm:top-[242px] md:left-0 md:top-[250px] lg:left-2 lg:top-72 lg:gap-3 lg:rounded-2xl lg:px-5 lg:py-4 lg:text-sm">
              <SiTypescript size={22} className="text-blue-500" />
              TypeScript
            </div>

            {/* Electron */}
            <div className="absolute left-0 top-[300px] z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1020]/90 px-3 py-3 text-xs font-bold text-white shadow-xl backdrop-blur sm:left-3 sm:top-[316px] md:left-5 md:top-[326px] lg:left-10 lg:top-[368px] lg:gap-3 lg:rounded-2xl lg:px-5 lg:py-4 lg:text-sm">
              <SiElectron size={22} className="text-slate-300" />
              Electron
            </div>

            {/* Frontend */}
            <div className="absolute right-0 top-[88px] z-20 w-[88px] rounded-xl border border-white/10 bg-[#0b1020]/90 p-3 shadow-xl backdrop-blur sm:right-3 sm:top-24 md:right-5 md:top-24 lg:right-6 lg:top-[88px] lg:w-[104px] lg:rounded-2xl lg:p-5">
              <Code2 className="mb-2 text-blue-400 lg:mb-3" size={22} />

              <p className="text-xs text-slate-400 lg:text-sm">
                {t.hero.frontend}
              </p>
            </div>

            {/* Backend */}
            <div className="absolute right-0 top-[184px] z-20 w-[88px] rounded-xl border border-white/10 bg-[#0b1020]/90 p-3 shadow-xl backdrop-blur sm:right-3 sm:top-[194px] md:right-5 md:top-[198px] lg:right-6 lg:top-[200px] lg:w-[104px] lg:rounded-2xl lg:p-5">
              <Server className="mb-2 text-blue-400 lg:mb-3" size={22} />

              <p className="text-xs text-slate-400 lg:text-sm">
                {t.hero.backend}
              </p>
            </div>

            {/* Escritorio */}
            <div className="absolute right-0 top-[280px] z-20 w-[88px] rounded-xl border border-white/10 bg-[#0b1020]/90 p-3 shadow-xl backdrop-blur sm:right-3 sm:top-[292px] md:right-5 md:top-[300px] lg:right-6 lg:top-[312px] lg:w-[104px] lg:rounded-2xl lg:p-5">
              <Monitor className="mb-2 text-blue-400 lg:mb-3" size={22} />

              <p className="text-xs text-slate-400 lg:text-sm">
                {t.hero.desktop}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}