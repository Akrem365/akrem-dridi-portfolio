"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/site";

const labels: Record<string, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  fr: { short: "FR", full: "Français" },
};

export default function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-line p-0.5 text-xs font-medium">
      {locales.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={`/${l}${rest}`}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            title={labels[l].full}
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; SameSite=Lax`;
            }}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              active ? "bg-ink text-bg" : "text-muted hover:text-ink"
            }`}
          >
            <span aria-hidden="true">{labels[l].short}</span>
            <span className="sr-only">{labels[l].full}</span>
          </Link>
        );
      })}
    </nav>
  );
}
