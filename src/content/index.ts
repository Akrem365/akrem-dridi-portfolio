import type { Locale } from "@/lib/site";
import en from "./en";
import fr from "./fr";

const dictionaries = { en, fr };

export const getDictionary = (locale: Locale) => dictionaries[locale];
