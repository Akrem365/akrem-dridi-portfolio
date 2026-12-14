import type { Dictionary } from "@/content/en";
import { featuredMeta, type FeaturedSlug } from "@/content/projects";
import { lastUpdated, links, locales, person, siteUrl, type Locale } from "./site";

// Schema.org data shared by the pages. Stable @id values let search engines
// connect the person, the website and the case studies into one entity.
export const ids = {
  person: `${siteUrl}/#person`,
  website: `${siteUrl}/#website`,
};

// Language-neutral topics (schema.org knowsAbout). Keep in line with the skills on the page.
const knowsAbout = [
  "Python",
  "Backend development",
  "FastAPI",
  "Flask",
  "Django",
  "REST APIs",
  "PostgreSQL",
  "MongoDB",
  "Data engineering",
  "Data pipelines",
  "Web scraping",
  "Automation",
  "Machine learning",
  "Deep learning",
  "Graph neural networks",
  "Fraud detection",
  "Large language models",
  "Retrieval-augmented generation",
  "AI agents",
  "Generative AI",
];

function personNode(lang: Locale, dict: Dictionary) {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    url: `${siteUrl}/${lang}`,
    image: `${siteUrl}/akrem.webp`,
    jobTitle: dict.meta.jobTitle,
    description: dict.meta.description,
    address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: "TN" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Faculté des Sciences de Monastir",
      alternateName: "Faculty of Sciences of Monastir",
      address: { "@type": "PostalAddress", addressLocality: "Monastir", addressCountry: "TN" },
    },
    hasCredential: dict.experience.education.map((e) => ({
      "@type": "EducationalOccupationalCredential",
      name: e.degree,
      credentialCategory: "degree",
    })),
    knowsLanguage: ["fr", "en"],
    knowsAbout,
    sameAs: [links.github, links.linkedin],
  };
}

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: siteUrl,
  name: person.name,
  inLanguage: [...locales],
  publisher: { "@id": ids.person },
};

// Home page: the page is about one person, so it is a ProfilePage (Google's guidance).
export function homeJsonLd(lang: Locale, dict: Dictionary) {
  const url = `${siteUrl}/${lang}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: dict.meta.title,
        inLanguage: lang,
        isPartOf: { "@id": ids.website },
        mainEntity: { "@id": ids.person },
        dateModified: lastUpdated,
      },
      personNode(lang, dict),
      website,
    ],
  };
}

// Case study pages: a creative work authored by the person, plus a breadcrumb.
export function caseStudyJsonLd(lang: Locale, dict: Dictionary, slug: FeaturedSlug) {
  const p = dict.projects[slug];
  const meta = featuredMeta[slug];
  const home = `${siteUrl}/${lang}`;
  const url = `${home}/work/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: p.title,
        headline: p.title,
        description: p.summary,
        genre: dict.work.kinds[meta.kind],
        keywords: meta.stack.join(", "),
        inLanguage: lang,
        author: { "@id": ids.person },
        isPartOf: { "@id": ids.website },
        dateModified: lastUpdated,
        ...(meta.repo && {
          isBasedOn: { "@type": "SoftwareSourceCode", codeRepository: meta.repo, programmingLanguage: "Python" },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: person.name, item: home },
          { "@type": "ListItem", position: 2, name: p.title, item: url },
        ],
      },
      { "@type": "Person", "@id": ids.person, name: person.name, url: home, sameAs: [links.github, links.linkedin] },
    ],
  };
}

// JSON inside <script> must not contain "</script>" or "<!--": escape every "<".
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
