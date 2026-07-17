"use client";

import {
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import { useLanguage } from "@/hooks/useLanguage";

export default function Contact() {
  const { t } = useLanguage();

  const links = [
    {
      label: t.contact.email,
      value: "jorgemorales3082@gmail.com",
      href: "mailto:jorgemorales3082@gmail.com",
      icon: Mail,
      iconStyle: `
        border-blue-500
        bg-blue-500/[0.08]
        text-blue-400
        shadow-[inset_0_0_24px_rgba(59,130,246,0.08),0_0_28px_rgba(59,130,246,0.12)]
      `,
      hoverStyle: `
        hover:border-blue-400/45
        hover:shadow-[0_0_45px_rgba(59,130,246,0.13)]
      `,
    },
    {
      label: t.contact.linkedin,
      value: "Jorge Ladrón de Guevara",
      href: "https://www.linkedin.com/in/jorge-ladr%C3%B3n-de-guevara/",
      icon: Linkedin,
      iconStyle: `
        border-blue-500
        bg-blue-500/[0.08]
        text-white
        shadow-[inset_0_0_24px_rgba(59,130,246,0.08),0_0_28px_rgba(59,130,246,0.12)]
      `,
      hoverStyle: `
        hover:border-blue-400/45
        hover:shadow-[0_0_45px_rgba(59,130,246,0.13)]
      `,
    },
    {
      label: t.contact.github,
      value: "JorgeLadronDeGuevara",
      href: "https://github.com/JorgeLadronDeGuevara",
      icon: Github,
      iconStyle: `
        border-blue-500
        bg-blue-500/[0.08]
        text-white
        shadow-[inset_0_0_24px_rgba(59,130,246,0.08),0_0_28px_rgba(59,130,246,0.12)]
      `,
      hoverStyle: `
        hover:border-blue-400/45
        hover:shadow-[0_0_45px_rgba(59,130,246,0.13)]
      `,
    },
    {
      label: t.contact.whatsapp,
      value: t.contact.whatsappAvailability,
      href:
        "https://wa.me/50766518412?text=Hola%20Jorge,%20vi%20tu%20portafolio%20y%20me%20gustaría%20conversar%20contigo.",
      icon: MessageCircle,
      iconStyle: `
        border-emerald-500
        bg-emerald-500/[0.08]
        text-emerald-400
        shadow-[inset_0_0_24px_rgba(16,185,129,0.08),0_0_28px_rgba(16,185,129,0.12)]
      `,
      hoverStyle: `
        hover:border-emerald-400/45
        hover:shadow-[0_0_45px_rgba(16,185,129,0.13)]
      `,
    },
  ];

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        border-t
        border-white/[0.06]
        pt-12
        pb-16
        sm:pt-14
        sm:pb-20
        lg:pt-16
        lg:pb-20
      "
    >
      {/* Iluminación exterior */}
      <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-[180px]" />

      <div className="pointer-events-none absolute right-0 top-32 -z-10 h-[480px] w-[480px] rounded-full bg-purple-500/[0.06] blur-[160px]" />

      <div className="relative mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <div
            className="
              relative
              isolate
              overflow-hidden
              rounded-[1.75rem]
              border
              border-violet-500/65
              bg-[#040a16]/95
              px-4
              py-6
              sm:px-8
              sm:py-8
              shadow-[0_0_70px_rgba(59,130,246,0.07)]
              backdrop-blur-xl
              sm:px-8
              sm:py-8
              lg:px-10
              lg:py-9
              xl:px-12
              xl:py-10
            "
          >
            {/* Línea azul superior */}
            <div
              className="
                pointer-events-none
                absolute
                left-0
                top-0
                h-px
                w-[45%]
                bg-gradient-to-r
                from-blue-500
                via-blue-400/70
                to-transparent
              "
            />

            {/* Brillo interior izquierdo */}
            <div
              className="
                pointer-events-none
                absolute
                -left-48
                top-20
                -z-10
                h-[460px]
                w-[460px]
                rounded-full
                bg-blue-500/[0.11]
                blur-[170px]
              "
            />

            {/* Brillo interior derecho */}
            <div
              className="
                pointer-events-none
                absolute
                -right-44
                bottom-[-120px]
                -z-10
                h-[460px]
                w-[460px]
                rounded-full
                bg-violet-500/[0.10]
                blur-[170px]
              "
            />

            {/* Patrón decorativo */}
            <div
              className="
                pointer-events-none
                absolute
                bottom-[-14px]
                left-0
                hidden
                h-[125px]
                w-[260px]
                opacity-40
                lg:block
              "
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(79,70,229,0.95) 1.5px, transparent 1.7px)",
                backgroundSize: "24px 24px",
                maskImage:
                  "linear-gradient(to right, black, transparent), linear-gradient(to top, black, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, black, transparent), linear-gradient(to top, black, transparent)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            />

            <div
              className="
                relative
                z-10
                grid
                min-w-0
                items-center
                gap-9
                lg:grid-cols-[0.98fr_1.02fr]
                lg:gap-10
                xl:gap-12
              "
            >
              {/* Columna izquierda */}
              <div className="min-w-0 lg:pr-2">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex items-center">
                    <span
                      className="
                        h-2.5
                        w-2.5
                        rounded-full
                        bg-blue-500
                        shadow-[0_0_18px_rgba(59,130,246,0.95)]
                      "
                    />

                    <span
                      className="
                        h-px
                        w-8
                        bg-gradient-to-r
                        from-blue-500
                        to-blue-500/10
                      "
                    />
                  </div>

                  <p
                    className="
                      text-xs
                      font-semibold
                      uppercase
                      tracking-[0.32em]
                      text-blue-400
                      sm:text-sm
                    "
                  >
                    {t.contact.label}
                  </p>
                </div>

                <h2
                  className="
                    max-w-[620px]
                    break-words
                    text-[32px]
                    font-black
                    leading-[1.05]
                    tracking-[-0.04em]
                    text-white
                    sm:text-[40px]
                    lg:text-[44px]
                    xl:text-[48px]
                  "
                >
                  <span className="block">
                    {t.contact.titleLine1}
                  </span>

                  <span
                    className="
                      block
                      bg-gradient-to-r
                      from-blue-500
                      via-blue-400
                      to-violet-400
                      bg-clip-text
                      text-transparent
                    "
                  >
                    {t.contact.titleHighlight}
                  </span>
                </h2>

                <div className="mt-5 flex items-center">
                  <span
                    className="
                      h-[2px]
                      w-[115px]
                      rounded-full
                      bg-gradient-to-r
                      from-sky-400
                      via-blue-500
                      to-violet-500
                    "
                  />

                  <span
                    className="
                      -ml-1
                      h-2.5
                      w-2.5
                      rounded-full
                      bg-indigo-500
                      shadow-[0_0_16px_rgba(99,102,241,0.95)]
                    "
                  />
                </div>

                <p
                  className="
                    mt-5
                    max-w-[540px]
                    break-words
                    text-[15px]
                    leading-7
                    text-slate-400
                    lg:text-base
                  "
                >
                  {t.contact.description}
                </p>
              </div>

              {/* Columna derecha */}
              <div className="grid min-w-0 gap-3">
                {links.map((link) => {
                  const Icon = link.icon;
                  const isExternal = link.href.startsWith("http");

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      aria-label={`${t.contact.openLink} ${link.label}`}
                      className={`
                        group
                        flex
                        min-h-[82px]
                        w-full
                        min-w-0
                        items-center
                        justify-between
                        gap-3
                        overflow-hidden
                        rounded-[1.1rem]
                        border
                        border-blue-400/[0.18]
                        bg-[#060d1e]/80
                        px-4
                        py-3
                        shadow-[inset_0_1px_0_rgba(255,255,255,0.015)]
                        backdrop-blur-md
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:bg-[#081225]
                        sm:min-h-[88px]
                        sm:gap-4
                        sm:px-5
                        lg:min-h-[92px]
                        ${link.hoverStyle}
                      `}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5">
                        <div
                          className={`
                            flex
                            h-[50px]
                            w-[50px]
                            shrink-0
                            items-center
                            justify-center
                            rounded-[0.95rem]
                            border
                            transition-all
                            duration-300
                            group-hover:scale-[1.04]
                            sm:h-[54px]
                            sm:w-[54px]
                            lg:h-[58px]
                            lg:w-[58px]
                            ${link.iconStyle}
                          `}
                        >
                          <Icon
                            className="
                              h-5
                              w-5
                              stroke-[2]
                              sm:h-6
                              sm:w-6
                              lg:h-7
                              lg:w-7
                            "
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p
                            className="
                              text-base
                              font-bold
                              tracking-[-0.02em]
                              text-white
                              sm:text-lg
                              lg:text-xl
                            "
                          >
                            {link.label}
                          </p>

                          <p
                            className="
                              mt-1
                              max-w-full
                              truncate
                              text-sm
                              text-slate-400
                              transition-colors
                              duration-300
                              group-hover:text-slate-300
                              sm:text-[15px]
                              lg:text-base
                            "
                          >
                            {link.value}
                          </p>
                        </div>
                      </div>

                      <ChevronRight
                        className="
                          h-6
                          w-6
                          shrink-0
                          stroke-[2]
                          text-indigo-500
                          transition-transform
                          duration-300
                          group-hover:translate-x-1
                          group-hover:text-violet-400
                        "
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}