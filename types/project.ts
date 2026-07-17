export type Locale = "en" | "es";

export type LocalizedText = Record<Locale, string>;

export type ProjectOverviewItem = {
  label: LocalizedText;
  value: LocalizedText;
};

export type ProjectProcessStep = {
  title: LocalizedText;
  description: LocalizedText;
};

export type ProjectFeature = {
  title: LocalizedText;
  description: LocalizedText;
};

export type ProjectChallenge = {
  title: LocalizedText;
  description: LocalizedText;
};

export type ProjectGalleryImage = {
  src: string;
  alt: LocalizedText;
};

export type ProjectTheme = {
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  accentDot: string;
  accentGlow: string;
  accentLine: string;

  accentHoverBorder: string;
  accentHoverSoft: string;

  accentHoverText: string;
  accentLinkHover: string;
};

export type ProjectHighlight = {
  title: LocalizedText;
  description: LocalizedText;
};

export type Project = {
  slug: string;
  year: number;

  title: LocalizedText;
  type: LocalizedText;
  status: LocalizedText;

  shortDescription: LocalizedText;
  overview: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  role: LocalizedText;

  client?: LocalizedText;
  duration: LocalizedText;
  projectType: LocalizedText;

  website?: string;

  stack: string[];

  // Información breve usada actualmente en las tarjetas
  features: LocalizedText[];

  // Información destacada para el resumen del caso de estudio
  highlights: ProjectHighlight[];

  repository: "Private" | "Public";

  demoUrl?: string;
  githubUrl?: string;
  liveUrl?: string;

  thumbnail: string;

  // Imagen utilizada en la tarjeta destacada del Home
  featuredImage?: string;

  // Imágenes base del proyecto
  desktopImage: string;
  mobileImage?: string;

  // Imagen utilizada en el Hero del Case Study
  heroMockup?: string;

  featured?: boolean;

  theme?: ProjectTheme;

  // Información detallada para el caso de estudio
  overviewItems?: ProjectOverviewItem[];
  goals?: ProjectFeature[];
  process?: ProjectProcessStep[];
  caseStudyFeatures?: ProjectFeature[];
  challenges?: ProjectChallenge[];
  results?: ProjectFeature[];
  learning?: LocalizedText;
  gallery?: ProjectGalleryImage[];
};