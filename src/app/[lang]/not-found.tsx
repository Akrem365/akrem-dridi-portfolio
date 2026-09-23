import Link from "next/link";
import en from "@/content/en";

// not-found receives no params, so it stays in English with a link home.
export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{en.notFound.title}</h1>
      <p className="mt-3 text-muted">{en.notFound.text}</p>
      <Link href="/" className="mt-8 text-sm font-medium text-accent">
        {en.notFound.back} →
      </Link>
    </div>
  );
}
