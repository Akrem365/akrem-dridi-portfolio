import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { featuredMeta, featuredSlugs, isFeaturedSlug } from "@/content/projects";
import { defaultLocale, hasLocale, locales } from "@/lib/site";

// Share image for each case study (LinkedIn, X, messaging apps), same look as the home image.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Akrem Dridi case study";

export function generateStaticParams() {
  return locales.flatMap((lang) => featuredSlugs.map((slug) => ({ lang, slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : defaultLocale);
  const key = isFeaturedSlug(slug) ? slug : featuredSlugs[0];
  const p = dict.projects[key];
  const meta = featuredMeta[key];
  const photo = await readFile(join(process.cwd(), "src/assets/akrem-og.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#faf9f6",
          color: "#15181e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#1f3a6e", textTransform: "uppercase", letterSpacing: 2 }}>
            {`${dict.work.kinds[meta.kind]} · ${p.kicker}`}
          </div>
          <div style={{ fontSize: 58, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.12, marginTop: 24 }}>
            {p.title}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 36 }}>
            {meta.stack.map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 24,
                  color: "#1f3a6e",
                  background: "#e9eef7",
                  borderRadius: 10,
                  padding: "6px 14px",
                  marginRight: 12,
                  marginBottom: 12,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} width={72} height={72} alt="" style={{ borderRadius: 18, border: "2px solid #e5e2da" }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 20 }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Akrem Dridi</div>
            <div style={{ fontSize: 24, color: "#555c69" }}>{dict.hero.role}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
