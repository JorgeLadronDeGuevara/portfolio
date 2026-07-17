"use client";

import {
  Gauge,
  Images,
  Languages,
  LayoutTemplate,
  MessageCircleMore,
  PanelsTopLeft,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectFeaturesProps = {
  project: Project;
  locale: Locale;
};

const featureIcons = [
  LayoutTemplate,
  Images,
  Languages,
  MessageCircleMore,
  PanelsTopLeft,
  Gauge,
];

export default function ProjectFeatures({
  project,
  locale,
}: ProjectFeaturesProps) {
  const labels =
    locale === "es"
      ? {
          title: "Características principales",
          empty:
            "Las características del proyecto estarán disponibles próximamente.",
        }
      : {
          title: "Main features",
          empty:
            "The project features will be available soon.",
        };

  const features = project.caseStudyFeatures ?? [];
  const theme = getProjectTheme(project.theme);

  return (
    <div>
      <div>
        <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
          {labels.title}
        </h2>

        <div
          className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
        />
      </div>

      {features.length > 0 ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {features.map((feature, index) => {
            const FeatureIcon =
              featureIcons[index % featureIcons.length];

            return (
              <article
                key={`${feature.title[locale]}-${index}`}
                className={`
                  group
                  flex
                  min-h-[94px]
                  items-start
                  gap-3
                  rounded-xl
                  border
                  border-white/10
                  bg-white/[0.025]
                  p-3.5
                  transition
                  duration-300
                  hover:-translate-y-0.5
                  ${theme.accentHoverBorder}
                  ${theme.accentHoverSoft}
                `}
              >
                <div
                  className={`
                    flex
                    h-9
                    w-9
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
                  <FeatureIcon size={17} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-black leading-5 text-white">
                    {feature.title[locale]}
                  </h3>

                  <p className="mt-1 text-xs leading-[1.15rem] text-slate-400">
                    {feature.description[locale]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="mt-5 text-sm text-slate-500">
          {labels.empty}
        </p>
      )}
    </div>
  );
}