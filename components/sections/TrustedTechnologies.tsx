"use client";

import { techIcons } from "@/config/techIcons";
import { useLanguage } from "@/hooks/useLanguage";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Electron",
  "Firebase",
  "PostgreSQL",
  "MySQL",
  "Prisma",
];

export default function TrustedTechnologies() {
   const { t } = useLanguage();

  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-5 lg:py-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] px-5 py-7 backdrop-blur lg:px-8 lg:py-8">
          <p className="mb-7 text-center text-[10px] font-bold uppercase tracking-[0.45em] text-blue-400 lg:mb-8 lg:text-xs lg:tracking-[0.55em]">
            {t.trustedTechnologies.title}
          </p>

          <div className="flex items-center gap-7 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-10 lg:gap-8 lg:overflow-visible lg:pb-0">
            {technologies.map((tech) => {
              const techData = techIcons[tech as keyof typeof techIcons];
              const Icon = techData.icon;

              return (
                <div
                  key={tech}
                  className="flex min-w-[52px] flex-col items-center gap-2 text-center lg:min-w-0 lg:gap-3"
                >
                  <Icon
                    className="text-3xl lg:text-4xl"
                    style={{ color: techData.color }}
                  />

                  <p className="hidden text-sm font-medium text-white lg:block">
                    {tech}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center gap-2 lg:hidden">
            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
            <span className="h-2 w-2 rounded-full bg-slate-600" />
            <span className="h-2 w-2 rounded-full bg-slate-600" />
          </div>
        </div>
      </div>
    </section>
  );
}