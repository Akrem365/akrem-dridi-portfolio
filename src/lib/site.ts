// French only for now. The English copy is kept in src/content/en.ts: to bring
// English back, add "en" here, restore its entries below and in the metadata
// alternates, and drop the /en redirect in src/proxy.ts.
export const locales = ["fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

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

export const cvFile: Record<Locale, string> = {
  fr: "/cv/CV-Akrem-Dridi-FR.pdf",
};

export const lastUpdated = "2026-12-03";
