import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { featuredMeta, featuredSlugs, moreWorkStacks, type MoreWorkKey } from "@/content/projects";
import { cvFile, hasLocale, links } from "@/lib/site";
import { EmailButton, EmailCopy } from "@/components/EmailActions";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Section, Tags, btnIcon, btnPrimary, btnSecondary } from "@/components/ui";
import HeroPhoto from "@/components/HeroPhoto";
import JsonLd from "@/components/JsonLd";
import { homeJsonLd } from "@/lib/jsonld";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <JsonLd data={homeJsonLd(lang, dict)} />
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-20">
        {/* One grid, two arrangements: avatar beside the name on mobile, portrait column on desktop. */}
        <div className="grid grid-cols-[80px_minmax(0,1fr)] gap-x-4 [grid-template-areas:'pill_pill'_'photo_name'_'rest_rest'] md:grid-cols-[minmax(0,1fr)_300px] md:gap-x-16 md:[grid-template-areas:'pill_photo'_'name_photo'_'rest_photo']">
          <p className="inline-flex items-center gap-2 justify-self-start rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted [grid-area:pill]">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-good opacity-40 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
            </span>
            {dict.hero.availability}
          </p>

          <HeroPhoto
            alt={dict.hero.photoAlt}
            className="mt-6 self-center [grid-area:photo] md:mt-0"
          />

          <h1 className="mt-6 self-center [grid-area:name]">
            <span className="block text-3xl font-semibold tracking-tight sm:text-5xl">Akrem Dridi</span>
            <span className="mt-1 block text-lg font-medium leading-snug text-accent sm:mt-2 sm:text-2xl">
              {dict.hero.role}
            </span>
          </h1>

          <div className="max-w-2xl [grid-area:rest]">
            <p className="mt-5 text-lg leading-relaxed text-muted">{dict.hero.value}</p>

            <ul className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-5">
              {dict.hero.proof.map((p) => (
                <li key={p} className="flex items-center gap-2 font-medium">
                  <span className="text-accent" aria-hidden="true">
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <EmailButton label={dict.hero.emailCta} labels={dict.contact} className={btnPrimary} />
              <a href={cvFile[lang]} download className={btnSecondary}>
                <DownloadIcon />
                {dict.hero.cvCta}
              </a>
              <a href={links.github} aria-label="GitHub" className={btnIcon} rel="me">
                <GitHubIcon />
              </a>
              <a href={links.linkedin} aria-label="LinkedIn" className={btnIcon} rel="me">
                <LinkedInIcon />
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">{dict.hero.location}</p>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <Section id="work" title={dict.work.title} intro={dict.work.intro}>
        <div className="flex flex-col gap-6">
          {featuredSlugs.map((slug) => {
            const p = dict.projects[slug];
            const meta = featuredMeta[slug];
            return (
              <article
                key={slug}
                className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/50 sm:p-8"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-accent">
                  {dict.work.kinds[meta.kind]} · {p.kicker}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  <Link href={`/${lang}/work/${slug}`} className="hover:underline hover:decoration-accent hover:underline-offset-4">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-3xl text-muted">{p.summary}</p>

                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  {p.metrics.map((m) => (
                    <div key={m.value} className="rounded-xl bg-bg p-4">
                      <dt className="sr-only">{m.label}</dt>
                      <dd>
                        <span className="block font-mono text-2xl font-semibold tracking-tight">{m.value}</span>
                        <span className="mt-1 block text-sm leading-snug text-muted">{m.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Tags items={meta.stack} />
                  <div className="flex shrink-0 items-center gap-4 text-sm font-medium">
                    {meta.repo && (
                      <a href={meta.repo} className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
                        <GitHubIcon />
                        {dict.work.code}
                      </a>
                    )}
                    <Link href={`/${lang}/work/${slug}`} className="inline-flex items-center gap-1.5 text-accent">
                      {dict.work.readCase}
                      <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* More work */}
      <Section id="more-work" title={dict.moreWork.title} intro={dict.moreWork.intro}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {(Object.keys(moreWorkStacks) as MoreWorkKey[]).map((key) => {
            const item = dict.moreWork.items[key];
            return (
              <li key={key} className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-semibold tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
                <div className="mt-auto pt-1">
                  <Tags items={moreWorkStacks[key]} />
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Client feedback */}
      <Section id="feedback" title={dict.feedback.title}>
        <ul className="grid gap-4 md:grid-cols-2">
          {dict.feedback.quotes.map((q) => (
            <li key={q}>
              <figure className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-6">
                <blockquote lang="en" className="leading-relaxed">
                  “{q}”
                </blockquote>
                <figcaption className="text-sm text-muted">{dict.feedback.source}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      {/* Services + experience */}
      <Section id="services" title={dict.services.title}>
        <ul className="grid gap-4 md:grid-cols-3">
          {dict.services.items.map((s) => (
            <li key={s.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title={dict.experience.title}>
        <div className="grid gap-12 md:grid-cols-[2fr_1fr]">
          <div>
            <ol className="flex flex-col gap-8 border-l border-line pl-6">
              {dict.experience.items.map((e) => (
                <li key={e.role} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" aria-hidden="true" />
                  <p className="font-mono text-xs text-muted">{e.period}</p>
                  <h3 className="mt-1 font-semibold">{e.role}</h3>
                  <p className="text-sm text-muted">{e.org}</p>
                  <p className="mt-2 text-sm leading-relaxed">{e.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{dict.experience.educationTitle}</h3>
              <ul className="mt-6 flex flex-col gap-6">
                {dict.experience.education.map((e) => (
                  <li key={e.degree}>
                    <p className="font-mono text-xs text-muted">{e.period}</p>
                    <h4 className="mt-1 text-sm font-semibold leading-snug">{e.degree}</h4>
                    <p className="text-sm text-muted">{e.org}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{dict.experience.languagesTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{dict.experience.languages}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title={dict.skills.title}>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {dict.skills.groups.map((g) => (
            <div key={g.name} className="border-t border-line pt-4">
              <dt className="text-sm font-semibold">{g.name}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{g.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* About */}
      <Section id="about" title={dict.about.title}>
        <div className="flex max-w-2xl flex-col gap-4 leading-relaxed text-ink/90">
          {dict.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title={dict.contact.title} intro={dict.contact.text}>
        <div className="flex flex-col gap-6">
          <EmailCopy copyLabel={dict.contact.copy} copiedLabel={dict.contact.copied} />
          <div className="flex flex-wrap items-center gap-3">
            <EmailButton label={dict.hero.emailCta} labels={dict.contact} className={btnPrimary} />
            <a href={cvFile[lang]} download className={btnSecondary}>
              <DownloadIcon />
              {dict.hero.cvCta}
            </a>
            <a href={links.linkedin} className={btnSecondary} rel="me">
              <LinkedInIcon />
              LinkedIn
            </a>
            <a href={links.github} className={btnSecondary} rel="me">
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
