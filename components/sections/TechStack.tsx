"use client";

import type { ComponentType, CSSProperties } from "react";

import {
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  Folder,
  MonitorCog,
  Server,
} from "lucide-react";

import {
  SiElectron,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiJsonwebtokens,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { motion } from "motion/react";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { useLanguage } from "@/hooks/useLanguage";

type StackItem = {
  name: string;
  icon: ComponentType<{
    className?: string;
    style?: CSSProperties;
  }>;
  color: string;
};

type Category = {
  id: "frontend" | "backend" | "database" | "desktop";
  icon: ComponentType<{
    className?: string;
    size?: number;
  }>;
  title: string;
  description: string;
  items: StackItem[];
  cardStyle: string;
  iconStyle: string;
  lineStyle: string;
  hoverStyle: string;
};

export default function TechStack() {
  const { t } = useLanguage();

  const categories: Category[] = [
    {
      id: "frontend",
      icon: Code2,
      title: t.stack.categories.frontend.title,
      description: t.stack.categories.frontend.description,
      items: [
        {
          name: "Next.js",
          icon: SiNextdotjs,
          color: "#FFFFFF",
        },
        {
          name: "React",
          icon: SiReact,
          color: "#61DAFB",
        },
        {
          name: "TypeScript",
          icon: SiTypescript,
          color: "#3178C6",
        },
        {
          name: "JavaScript",
          icon: SiJavascript,
          color: "#F7DF1E",
        },
        {
          name: "Tailwind CSS",
          icon: SiTailwindcss,
          color: "#06B6D4",
        },
      ],
      cardStyle:
        "border-blue-500/45 bg-gradient-to-b from-blue-500/[0.08] to-[#07101d]/90",
      iconStyle:
        "border-blue-400/70 bg-blue-500/10 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.12)]",
      lineStyle: "from-blue-400 to-blue-500",
      hoverStyle:
        "hover:border-blue-400/70 hover:shadow-[0_0_50px_rgba(59,130,246,0.12)]",
    },
    {
      id: "backend",
      icon: Server,
      title: t.stack.categories.backend.title,
      description: t.stack.categories.backend.description,
      items: [
        {
          name: "Node.js",
          icon: SiNodedotjs,
          color: "#5FA04E",
        },
        {
          name: "PHP",
          icon: SiPhp,
          color: "#777BB4",
        },
        {
          name: "Express.js",
          icon: SiExpress,
          color: "#FFFFFF",
        },
        {
          name: "JWT",
          icon: SiJsonwebtokens,
          color: "#D63AFF",
        },
        {
          name: "Prisma ORM",
          icon: SiPrisma,
          color: "#FFFFFF",
        },
      ],
      cardStyle:
        "border-cyan-500/40 bg-gradient-to-b from-cyan-500/[0.07] to-[#07101d]/90",
      iconStyle:
        "border-cyan-400/70 bg-cyan-500/10 text-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.12)]",
      lineStyle: "from-cyan-400 to-emerald-400",
      hoverStyle:
        "hover:border-cyan-400/70 hover:shadow-[0_0_50px_rgba(6,182,212,0.12)]",
    },
    {
      id: "database",
      icon: Database,
      title: t.stack.categories.database.title,
      description: t.stack.categories.database.description,
      items: [
        {
          name: "PostgreSQL",
          icon: SiPostgresql,
          color: "#75AADB",
        },
        {
          name: "SQLite",
          icon: SiSqlite,
          color: "#0F80CC",
        },
        {
          name: "Firebase Firestore",
          icon: SiFirebase,
          color: "#FFCA28",
        },
        {
          name: "MySQL",
          icon: SiMysql,
          color: "#4479A1",
        },
      ],
      cardStyle:
        "border-violet-500/45 bg-gradient-to-b from-violet-500/[0.08] to-[#0a0c1b]/90",
      iconStyle:
        "border-violet-400/70 bg-violet-500/10 text-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.14)]",
      lineStyle: "from-violet-400 to-purple-500",
      hoverStyle:
        "hover:border-violet-400/70 hover:shadow-[0_0_50px_rgba(139,92,246,0.14)]",
    },
    {
      id: "desktop",
      icon: MonitorCog,
      title: t.stack.categories.desktop.title,
      description: t.stack.categories.desktop.description,
      items: [
        {
          name: "Electron",
          icon: SiElectron,
          color: "#9FEAF9",
        },
        {
          name: "Local Storage",
          icon: Folder,
          color: "#FBBF24",
        },
        {
          name: "PDF Reports",
          icon: FileText,
          color: "#F8FAFC",
        },
        {
          name: "Excel Export",
          icon: FileSpreadsheet,
          color: "#22C55E",
        },
      ],
      cardStyle:
        "border-amber-500/40 bg-gradient-to-b from-amber-500/[0.06] to-[#11100c]/90",
      iconStyle:
        "border-amber-400/70 bg-amber-500/10 text-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.12)]",
      lineStyle: "from-amber-400 to-yellow-500",
      hoverStyle:
        "hover:border-amber-400/70 hover:shadow-[0_0_50px_rgba(245,158,11,0.12)]",
    },
  ];

  return (
    <section
      id="stack"
      className="relative overflow-hidden pt-14 pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-blue-500/[0.05] blur-[160px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[420px] w-[420px] rounded-full bg-violet-500/[0.05] blur-[150px]" />

      <Container>
        <FadeIn>
          <div className="mx-auto max-w-4xl text-center">
            {/* Etiqueta */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-gradient-to-r from-transparent to-blue-500" />
              <span className="h-2 w-2 rounded-full bg-blue-500" />

              <p className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-xs font-bold uppercase tracking-[0.28em] text-transparent sm:text-sm">
                {t.stack.label}
              </p>

              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <span className="h-px w-9 bg-gradient-to-r from-violet-500 to-transparent" />
            </div>

            {/* Título */}
            <h2 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              {t.stack.titleLine1}
              <br className="hidden sm:block" />{" "}
              <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                {t.stack.titleHighlight}
              </span>{" "}
              {t.stack.titleLine2}
            </h2>

            {/* Línea decorativa */}
            <div className="mt-4 flex items-center justify-center gap-4">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-blue-500" />
              <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_16px_rgba(139,92,246,0.8)]" />
              <span className="h-px w-10 bg-gradient-to-r from-violet-500 to-transparent" />
            </div>

            {/* Descripción */}
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              {t.stack.description}
            </p>
          </div>
        </FadeIn>

        {/* Tarjetas */}
        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <motion.article
                key={category.id}
                initial={{
                  opacity: 0,
                  y: 42,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`
                  group
                  flex
                  flex-col
                  rounded-[1.6rem]
                  border
                  p-5
                  transition-[transform,border-color,box-shadow,background-color]
                  duration-300
                  hover:-translate-y-1
                  sm:p-6
                  lg:min-h-[470px]
                  lg:rounded-[1.8rem]
                  lg:p-7
                  ${category.cardStyle}
                  ${category.hoverStyle}
                `}
              >
                {/* Icono principal */}
                <div
                  className={`
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-[1.2rem]
                    border
                    transition
                    duration-300
                    group-hover:scale-105
                    sm:h-[72px]
                    sm:w-[72px]
                    sm:rounded-[1.35rem]
                    ${category.iconStyle}
                  `}
                >
                  <CategoryIcon
                    size={30}
                    className="shrink-0 sm:h-[34px] sm:w-[34px]"
                  />
                </div>

                <h3 className="mt-5 text-[22px] font-black text-white sm:mt-7 sm:text-2xl">
                  {category.title}
                </h3>

                <div
                  className={`
                    mt-2.5
                    h-[2px]
                    w-10
                    bg-gradient-to-r
                    sm:mt-3
                    ${category.lineStyle}
                  `}
                />

                <p className="mt-3 text-sm leading-6 text-slate-300 sm:mt-4 lg:min-h-[72px] lg:text-[15px]">
                  {category.description}
                </p>

                {/* Tecnologías */}
                <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                  {category.items.map((item) => {
                    const ItemIcon = item.icon;

                    return (
                      <span
                        key={item.name}
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          border
                          border-white/10
                          bg-black/20
                          px-3
                          py-1.5
                          text-xs
                          font-medium
                          text-slate-200
                          transition
                          duration-200
                          hover:border-white/25
                          hover:bg-white/[0.06]
                          sm:py-2
                          lg:text-sm
                        "
                      >
                        <ItemIcon
                          className="h-4 w-4 shrink-0"
                          style={{ color: item.color }}
                        />

                        {item.name}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}