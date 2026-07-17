import type { ProjectTheme } from "@/types/project";

export const defaultProjectTheme: ProjectTheme = {
  accent: "from-pink-500 to-fuchsia-500",
  accentSoft: "bg-pink-500/[0.08]",
  accentBorder: "border-pink-500/30",
  accentText: "text-pink-400",
  accentDot: "bg-pink-500",
  accentGlow: "bg-pink-500/20",
  accentLine: "via-pink-500/35",

  accentHoverBorder: "hover:border-pink-500/30",
  accentHoverSoft: "hover:bg-pink-500/[0.035]",
  accentHoverText: "group-hover:text-pink-400",
  accentLinkHover: "hover:text-pink-400",
};

export function getProjectTheme(
  theme?: ProjectTheme,
): ProjectTheme {
  return theme ?? defaultProjectTheme;
}