import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { EmailCopy } from "@/components/EmailActions";
import { hasLocale } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: getDictionary(lang).legal.title,
    robots: { index: false },
    alternates: {
      canonical: `/${lang}/legal`,
      languages: { en: "/en/legal", fr: "/fr/legal", "x-default": "/en/legal" },
    },
  };
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { legal, contact } = getDictionary(lang);

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{legal.title}</h1>
      <div className="mt-10 flex flex-col gap-8 leading-relaxed">
        <section>
          <h2 className="font-semibold">{legal.publisherTitle}</h2>
          <p className="mt-2 text-muted">{legal.publisher}</p>
        </section>
        <section>
          <h2 className="font-semibold">{legal.contact}</h2>
          <div className="mt-2">
            <EmailCopy copyLabel={contact.copy} copiedLabel={contact.copied} />
          </div>
        </section>
        <section>
          <h2 className="font-semibold">{legal.hostTitle}</h2>
          <p className="mt-2 text-muted">{legal.host}</p>
        </section>
        <section>
          <h2 className="font-semibold">{legal.privacyTitle}</h2>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-muted">
            {legal.privacy.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
