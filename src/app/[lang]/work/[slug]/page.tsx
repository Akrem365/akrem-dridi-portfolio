import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { featuredMeta, featuredSlugs, isFeaturedSlug } from "@/content/projects";
import { hasLocale, locales, person } from "@/lib/site";
import { caseStudyJsonLd } from "@/lib/jsonld";
import JsonLd from "@/components/JsonLd";
import Flow from "@/components/Flow";
import { EmailButton } from "@/components/EmailActions";
import { ArrowLeftIcon, ArrowRightIcon, GitHubIcon } from "@/components/icons";
import { Tags, btnPrimary } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => featuredSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isFeaturedSlug(slug)) return {};
  const p = getDictionary(lang).projects[slug];
  return {
    title: p.title,
    description: p.summary,
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { en: `/en/work/${slug}`, fr: `/fr/work/${slug}`, "x-default": `/en/work/${slug}` },
    },
    // Setting openGraph here replaces the layout's whole object, so repeat the shared fields.
    // The share image comes from ./opengraph-image.tsx.
    openGraph: {
      type: "article",
      siteName: person.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
      title: p.title,
      description: p.summary,
      url: `/${lang}/work/${slug}`,
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-10 md:grid-cols-[180px_1fr] md:gap-10">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3 leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isFeaturedSlug(slug)) notFound();
  const dict = getDictionary(lang);
  const p = dict.projects[slug];
  const meta = featuredMeta[slug];
  const nextSlug = featuredSlugs[(featuredSlugs.indexOf(slug) + 1) % featuredSlugs.length];

  return (
    <article className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
      <JsonLd data={caseStudyJsonLd(lang, dict, slug)} />
      <Link href={`/${lang}#work`} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeftIcon />
        {dict.caseStudy.back}
      </Link>

      <header className="mt-8">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">
          {dict.work.kinds[meta.kind]} · {p.kicker}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Tags items={meta.stack} />
          {meta.repo && (
            <a href={meta.repo} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              <GitHubIcon />
              {dict.caseStudy.code}
            </a>
          )}
        </div>
        {meta.kind === "client" && (
          <p className="mt-6 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
            {dict.caseStudy.confidential}
          </p>
        )}
      </header>

      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        {p.metrics.map((m) => (
          <div key={m.value} className="rounded-2xl border border-line bg-surface p-5">
            <dt className="sr-only">{m.label}</dt>
            <dd>
              <span className="block font-mono text-3xl font-semibold tracking-tight">{m.value}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{m.label}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12">
        <Block title={dict.caseStudy.context}>
          <p className="leading-relaxed">{p.context}</p>
        </Block>
        <Block title={dict.caseStudy.approach}>
          <List items={p.approach} />
        </Block>
        <Block title={dict.caseStudy.architecture}>
          <Flow steps={p.diagram.steps} caption={p.diagram.caption} />
        </Block>
        <Block title={dict.caseStudy.evaluation}>
          <List items={p.evaluation} />
        </Block>
        <Block title={dict.caseStudy.engineering}>
          <List items={p.engineering} />
          {p.note && <p className="mt-5 text-sm text-muted">{p.note}</p>}
        </Block>
      </div>

      <footer className="mt-6 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-lg font-semibold tracking-tight">{dict.caseStudy.cta}</p>
          <div className="mt-4">
            <EmailButton label={dict.hero.emailCta} labels={dict.contact} className={btnPrimary} />
          </div>
        </div>
        <Link href={`/${lang}/work/${nextSlug}`} className="group max-w-xs text-sm sm:text-right">
          <span className="text-muted">{dict.caseStudy.next}</span>
          <span className="mt-1 flex items-center gap-1.5 font-medium text-accent sm:justify-end">
            {dict.projects[nextSlug].title}
            <ArrowRightIcon className="shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </footer>
    </article>
  );
}
