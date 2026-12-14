import { serializeJsonLd } from "@/lib/jsonld";

// Server-rendered structured data, so crawlers read it without running JavaScript.
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
