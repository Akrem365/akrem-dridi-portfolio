import { NextResponse, type NextRequest } from "next/server";

// Only the bare "/" is negotiated: a remembered choice (cookie) wins, then the
// browser's Accept-Language. Deep links like /fr/work/... are never redirected.
export function proxy(request: NextRequest) {
  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  let locale = saved === "en" || saved === "fr" ? saved : undefined;

  if (!locale) {
    const header = request.headers.get("accept-language") ?? "";
    const preferred = header
      .split(",")
      .map((part) => {
        const [tag, q] = part.trim().split(";q=");
        return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q)
      .find((entry) => entry.lang === "en" || entry.lang === "fr");
    locale = preferred?.lang ?? "en";
  }

  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = {
  matcher: "/",
};
