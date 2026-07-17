"use client";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";

import CaseStudyHero from "@/components/projects/case-study/CaseStudyHero";
import ProjectOverview from "@/components/projects/case-study/ProjectOverview";
import ProjectChallenge from "@/components/projects/case-study/ProjectChallenge";
import ProjectProcess from "@/components/projects/case-study/ProjectProcess";
import ProjectTechnologies from "@/components/projects/case-study/ProjectTechnologies";
import ProjectFeatures from "@/components/projects/case-study/ProjectFeatures";
import ProjectGallery from "@/components/projects/case-study/ProjectGallery";
import ProjectResults from "@/components/projects/case-study/ProjectResults";
import ProjectNavigation from "@/components/projects/case-study/ProjectNavigation";
import { getProjects } from "@/lib/projects";

import Link from "next/link";
import { ArrowUpRight, MessageCircleMore } from "lucide-react";

import { useLanguage } from "@/hooks/useLanguage";

import { getProjectTheme } from "@/config/projectTheme";

type ProjectCaseStudyProps = {
  project: Project;
};

export default function ProjectCaseStudy({
  project,
}: ProjectCaseStudyProps) {
    const { language } = useLanguage();

    const locale: Locale = language === "es" ? "es" : "en";

    const projects = getProjects();
        const currentIndex = projects.findIndex(
        (item) => item.slug === project.slug,
        );

    const previousProject =
    currentIndex > 0
        ? projects[currentIndex - 1]
        : projects[projects.length - 1];

    const nextProject =
    currentIndex < projects.length - 1
        ? projects[currentIndex + 1]
        : projects[0];

    const theme = getProjectTheme(project.theme);

    return (
        <main className="min-h-screen bg-[#030711]">
        <CaseStudyHero project={project} locale={locale} />

        <ProjectOverview project={project} locale={locale} />

        <ProjectChallenge project={project} locale={locale} />

        <ProjectProcess project={project} locale={locale} />

        <section className="relative py-3">
            <Container>
            <FadeIn>
                <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#07101b]/90 shadow-[0_28px_80px_rgba(0,0,0,0.24)]">
                {/* Luces ambientales */}
                <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-500/[0.04] blur-[110px]" />

                <div
                    className={`
                        pointer-events-none
                        absolute
                        -right-24
                        top-1/2
                        h-72
                        w-72
                        -translate-y-1/2
                        rounded-full
                        ${theme.accentGlow}
                        opacity-20
                        blur-[110px]
                    `}
                />

                <div className="relative grid items-start lg:grid-cols-[0.44fr_0.56fr]">
                    {/* Línea divisoria centrada */}
                    <div
                        className="
                        pointer-events-none
                        absolute
                        bottom-6
                        left-[44%]
                        top-6
                        hidden
                        w-px
                        bg-gradient-to-b
                        from-transparent
                        via-white/15
                        to-transparent
                        lg:block
                        "
                    />

                    {/* Tecnologías */}
                    <div className="p-5 sm:p-6 lg:pr-8">
                        <ProjectTechnologies
                        project={project}
                        locale={locale}
                        />
                    </div>

                    {/* Características */}
                    <div className="border-t border-white/10 p-5 sm:p-6 lg:border-t-0 lg:pl-8">
                        <ProjectFeatures
                        project={project}
                        locale={locale}
                        />
                    </div>
                    </div>
                </div>
            </FadeIn>
            </Container>
        </section>

        <ProjectGallery
            project={project}
            locale={locale}
        />
        <ProjectResults project={project} locale={locale} />

        <section className="relative py-3">
            <Container>
                <FadeIn>
                <div
                    className={`
                        relative
                        overflow-hidden
                        rounded-[1.6rem]
                        border
                        ${theme.accentBorder}
                        bg-[#07101b]/90
                        px-6
                        py-8
                        text-center
                        shadow-[0_28px_80px_rgba(0,0,0,0.24)]
                        sm:px-8
                        lg:py-10
                    `}
                >
                    {/* Luces */}
                    <div
                        className={`
                            pointer-events-none
                            absolute
                            -left-20
                            top-1/2
                            h-64
                            w-64
                            -translate-y-1/2
                            rounded-full
                            ${theme.accentGlow}
                            opacity-35
                            blur-[100px]
                        `}
                    />

                    <div className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-blue-500/[0.1] blur-[100px]" />

                    <div className="relative mx-auto max-w-3xl">
                    <div
                        className={`
                            mx-auto
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            border
                            ${theme.accentBorder}
                            ${theme.accentSoft}
                            ${theme.accentText}
                        `}
                    >
                        <MessageCircleMore size={22} />
                    </div>

                    <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">
                        {locale === "es"
                        ? "¿Tienes un proyecto similar?"
                        : "Have a similar project in mind?"}
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                        {locale === "es"
                        ? "Podemos conversar sobre tu idea y convertirla en una solución web o de escritorio clara, funcional y adaptada a tus necesidades."
                        : "Let’s discuss your idea and turn it into a clear, functional web or desktop solution tailored to your needs."}
                    </p>

                    <div className="mt-6 flex justify-center">
                        <Link
                            href="/#contact"
                            className={`
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-gradient-to-r
                                ${theme.accent}
                                px-5
                                py-3
                                text-sm
                                font-bold
                                text-white
                                shadow-[0_14px_40px_rgba(0,0,0,0.24)]
                                transition
                                duration-300
                                hover:-translate-y-0.5
                                hover:shadow-[0_18px_50px_rgba(0,0,0,0.34)]
                            `}
                        >
                        {locale === "es" ? "Hablemos" : "Let’s talk"}
                        <ArrowUpRight size={17} />
                        </Link>
                    </div>
                    </div>
                </div>
                </FadeIn>
            </Container>
            </section>
            <Container>
                <ProjectNavigation
                    project={project}
                    previous={previousProject}
                    next={nextProject}
                    locale={locale}
                />
            </Container>
        </main>
    );
}