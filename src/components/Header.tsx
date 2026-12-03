import Link from "next/link";
import type { Dictionary } from "@/content/en";
import { cvFile, locales, type Locale } from "@/lib/site";
import LangSwitch from "./LangSwitch";

export default function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const nav = [
    { href: `/${lang}#work`, label: dict.nav.work },
    { href: `/${lang}#experience`, label: dict.nav.experience },
    { href: `/${lang}#about`, label: dict.nav.about },
    { href: `/${lang}#contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        {dict.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${lang}`} className="font-semibold tracking-tight">
          Akrem Dridi
        </Link>
        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-5 text-sm text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={cvFile[lang]}
            download
            className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            {dict.nav.cv}
          </a>
          {/* Hidden while only one language is published. */}
          {locales.length > 1 && <LangSwitch lang={lang} label={dict.nav.languageLabel} />}
        </div>
      </div>
    </header>
  );
}
