import { arisNails } from "@/content/projects/aris-nails";
import { schoolSystem } from "@/content/projects/school-system";
import { youthForum } from "@/content/projects/youth-forum";
import type { Project } from "@/types/project";

const projects: Project[] = [
  arisNails,
  schoolSystem,
  youthForum,
];

export function getProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const currentIndex = projects.findIndex(
    (project) => project.slug === slug
  );

  if (currentIndex === -1) {
    return {
      previousProject: undefined,
      nextProject: undefined,
    };
  }

  const previousProject =
    currentIndex === 0
      ? projects[projects.length - 1]
      : projects[currentIndex - 1];

  const nextProject =
    currentIndex === projects.length - 1
      ? projects[0]
      : projects[currentIndex + 1];

  return {
    previousProject,
    nextProject,
  };
}