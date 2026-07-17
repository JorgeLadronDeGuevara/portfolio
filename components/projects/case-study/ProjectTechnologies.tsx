"use client";

import type { ComponentType, CSSProperties } from "react";

import {
  SiCloudinary,
  SiElectron,
  SiFirebase,
  SiGithub,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import type { Locale, Project } from "@/types/project";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectTechnologiesProps = {
  project: Project;
  locale: Locale;
};

type TechnologyIcon = ComponentType<{
  className?: string;
  style?: CSSProperties;
}>;

type TechnologyConfig = {
  icon: TechnologyIcon;
  color: string;
};

type CategoryKey =
  | "frontend"
  | "backend"
  | "database"
  | "desktop"
  | "tools";

const technologyConfig: Record<string, TechnologyConfig> = {
  "Next.js": {
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  React: {
    icon: SiReact,
    color: "#61DAFB",
  },
  TypeScript: {
    icon: SiTypescript,
    color: "#3178C6",
  },
  JavaScript: {
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  Firebase: {
    icon: SiFirebase,
    color: "#FFCA28",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    color: "#75AADB",
  },
  SQLite: {
    icon: SiSqlite,
    color: "#0F80CC",
  },
  "Node.js": {
    icon: SiNodedotjs,
    color: "#5FA04E",
  },
  Electron: {
    icon: SiElectron,
    color: "#9FEAF9",
  },
  Cloudinary: {
    icon: SiCloudinary,
    color: "#3448C5",
  },
  Vercel: {
    icon: SiVercel,
    color: "#FFFFFF",
  },
  GitHub: {
    icon: SiGithub,
    color: "#FFFFFF",
  },
};

function getCategory(technology: string): CategoryKey {
  const frontend = [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "HTML",
    "CSS",
  ];

  const backend = ["Node.js", "Express.js", "Prisma"];

  const database = [
    "Firebase",
    "Firestore",
    "PostgreSQL",
    "MySQL",
    "SQLite",
  ];

  const desktop = ["Electron"];

  const tools = [
    "Cloudinary",
    "Vercel",
    "GitHub",
  ];

  if (frontend.includes(technology)) return "frontend";
  if (backend.includes(technology)) return "backend";
  if (database.includes(technology)) return "database";
  if (desktop.includes(technology)) return "desktop";
  if (tools.includes(technology)) return "tools";

  return "tools";
}

export default function ProjectTechnologies({
  project,
  locale,
}: ProjectTechnologiesProps) {
  const labels =
    locale === "es"
        ? {
            title: "Tecnologías utilizadas",
            frontend: "Frontend",
            backend: "Backend",
            database: "Base de datos",
            desktop: "Escritorio",
            tools: "Herramientas",
        }
        : {
            title: "Technologies used",
            frontend: "Frontend",
            backend: "Backend",
            database: "Database",
            desktop: "Desktop",
            tools: "Tools",
        };

  const groupedStack = project.stack.reduce<
    Partial<Record<CategoryKey, string[]>>
  >((groups, technology) => {
    const category = getCategory(technology);

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category]?.push(technology);

    return groups;
  }, {});

  const categories = Object.entries(groupedStack) as [
    CategoryKey,
    string[],
  ][];

  const gridColumns =
    categories.length === 1
      ? "grid-cols-1"
      : categories.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : categories.length === 3
          ? "grid-cols-1 sm:grid-cols-3"
          : categories.length === 5
            ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-6"
            : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4";

  const theme = getProjectTheme(project.theme);

  function getCategoryLayout(index: number) {
    if (categories.length !== 5) return "";

    return index < 3
      ? "xl:col-span-2"
      : "xl:col-span-3";
  }

  return (
    <div className="h-full">
      <div>
        <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
          {labels.title}
        </h2>

        <div
          className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
        />
      </div>

      <div
        className={`mt-6 grid gap-x-0 gap-y-6 ${gridColumns}`}
      >
        {categories.map(([category, technologies], index) => (
          <div
            key={category}
            className={`
              min-w-0
              px-0
              sm:px-5
              ${getCategoryLayout(index)}
              ${
                index > 0
                  ? "border-t border-white/10 pt-5 sm:border-t-0 sm:pt-0"
                  : ""
              }
              ${
                categories.length === 5
                  ? index === 1 || index === 2 || index === 4
                    ? "xl:border-l xl:border-white/10"
                    : ""
                  : index > 0
                    ? "sm:border-l sm:border-white/10"
                    : ""
              }
              ${
                categories.length === 5 && index === 3
                  ? "xl:mt-6 xl:border-t xl:border-white/10 xl:pt-6 xl:pl-0"
                  : ""
              }
              ${
                categories.length === 5 && index === 4
                  ? "xl:mt-6 xl:border-t xl:border-white/10 xl:pt-6"
                  : ""
              }
              ${index === 0 ? "sm:pl-0" : ""}
            `}
          >
            <h3
              className={`
                min-h-[32px]
                text-sm
                font-bold
                leading-5
                ${theme.accentText}
              `}
            >
              {labels[category]}
            </h3>

            <div className="mt-3 space-y-3">
              {technologies.map((technology) => {
                const config = technologyConfig[technology];
                const TechnologyIcon = config?.icon;

                return (
                  <div
                    key={technology}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.035]">
                      {TechnologyIcon ? (
                        <TechnologyIcon
                          className="h-4 w-4"
                          style={{
                            color: config.color,
                          }}
                        />
                      ) : (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${theme.accentDot}`}
                        />
                      )}
                    </div>

                    <span>{technology}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}