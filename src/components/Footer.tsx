import Link from "next/link";
import type { Dictionary } from "@/content/en";
import { lastUpdated, links, type Locale } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

export default function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const updated = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    month: "long",
    year: "numeric",
  }).format(new Date(lastUpdated));

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date(lastUpdated).getFullYear()} Akrem Dridi · {dict.footer.updated} {updated}
        </p>
        <div className="flex items-center gap-5">
          <Link href={`/${lang}/legal`} className="hover:text-ink">
            {dict.footer.legal}
          </Link>
          <a href={links.github} aria-label="GitHub" className="hover:text-ink" rel="me">
            <GitHubIcon />
          </a>
          <a href={links.linkedin} aria-label="LinkedIn" className="hover:text-ink" rel="me">
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
