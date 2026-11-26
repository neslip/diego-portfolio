import { en } from "./en";
import { es } from "./es";
import type { Locale } from "./locales";
import type { Dictionary } from "./types";

export * from "./locales";

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
