import { en } from "./en";
import { es } from "./es";
import type { Language } from "./types";

export const translations = {
  en,
  es,
};

export function getTranslations(language: Language) {
  return translations[language];
}