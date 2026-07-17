import {
  SiCloudinary,
  SiElectron,
  SiFirebase,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const techIcons = {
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
  "Node.js": {
    icon: SiNodedotjs,
    color: "#5FA04E",
  },
  Electron: {
    icon: SiElectron,
    color: "#47848F",
  },
  Firebase: {
    icon: SiFirebase,
    color: "#FFCA28",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    color: "#336791",
  },
  MySQL: {
    icon: SiMysql,
    color: "#4479A1",
  },
  Prisma: {
    icon: SiPrisma,
    color: "#FFFFFF",
  },
  SQLite: {
    icon: SiSqlite,
    color: "#0F80CC",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  Cloudinary: {
    icon: SiCloudinary,
    color: "#3448C5",
  },
} as const;