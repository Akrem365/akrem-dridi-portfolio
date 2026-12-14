export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time (e.g. "akrem-dridi.vercel.app").
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const person = {
  name: "Akrem Dridi",
  city: "Tunis",
  country: "Tunisia",
};

export const links = {
  github: "https://github.com/Akrem365",
  linkedin: "https://www.linkedin.com/in/dridi-akrem",
};

// Split so the address never appears as plain text in the HTML (scraper protection).
export const emailParts = { user: "akremdridi613", domain: "gmail.com" };

// Only the French CV is published, on both language versions.
export const cvFile: Record<Locale, string> = {
  en: "/cv/CV-Akrem-Dridi-FR.pdf",
  fr: "/cv/CV-Akrem-Dridi-FR.pdf",
};

export const lastUpdated = "2026-12-14";
