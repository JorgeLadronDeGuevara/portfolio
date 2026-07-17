"use client";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { getProjects } from "@/lib/projects";
import FeaturedProjectCard from "@/components/projects/FeaturedProjectCard";
import SmallProjectCard from "@/components/projects/SmallProjectCard";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export default function SelectedWork() {
  const projects = getProjects();

  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  const { t } = useLanguage();
  return (
    <section
      id="work"
      className="relative overflow-hidden pt-16 pb-12 md:pt-20 md:pb-14"
    >
      <div className="absolute left-1/2 top-10 -z-10 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />
      <div className="absolute right-0 top-40 -z-10 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[160px]" />

      <Container>
        <FadeIn>
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                {t.work.label}
              </div>

              <h2 className="text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                {t.work.title} <br />

                <span className="bg-gradient-to-r from-[#4F8CFF] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                  {t.work.titleHighlight1}
                </span>

                <span className="text-white">
                  {" "}{t.work.titleConnector}{" "}
                </span>

                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
                  {t.work.titleHighlight2}
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
                {t.work.description}
              </p>
            </div>

            <a
              href="#contact"
              className="group mt-2 inline-flex items-center gap-4 text-sm font-semibold text-violet-300 transition hover:text-white"
            >
              {t.work.viewAllProjects}
              <span className="grid h-12 w-12 place-items-center rounded-full border border-violet-400/60 transition group-hover:-translate-y-1 group-hover:translate-x-1">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </div>
        </FadeIn>

        {featuredProject && (
          <FadeIn>
            <FeaturedProjectCard project={featuredProject} />
          </FadeIn>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {otherProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={0.08 * index}>
              <SmallProjectCard project={project} index={index} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-6 flex justify-center">
            <div className="rounded-full border border-violet-400/40 bg-violet-500/5 px-6 py-3 text-sm text-white/80 shadow-[0_0_35px_rgba(168,85,247,0.15)]">
              {t.work.moreProjects}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}