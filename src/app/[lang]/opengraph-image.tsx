import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { defaultLocale, hasLocale, locales } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Akrem Dridi – Python Backend Developer, Data Scientist & AI Engineer";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : defaultLocale);
  const photo = await readFile(join(process.cwd(), "src/assets/akrem-og.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#faf9f6",
          color: "#15181e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>Akrem Dridi</div>
          <div style={{ fontSize: 34, color: "#1f3a6e", marginTop: 12, lineHeight: 1.25 }}>{dict.hero.role}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 40, fontSize: 26, color: "#555c69" }}>
            {dict.hero.proof.map((p) => (
              <div key={p} style={{ display: "flex", alignItems: "center", marginTop: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: "#1f3a6e", marginRight: 16 }} />
                {p}
              </div>
            ))}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} width={300} height={300} alt="" style={{ borderRadius: 40, border: "2px solid #e5e2da" }} />
      </div>
    ),
    size,
  );
}
