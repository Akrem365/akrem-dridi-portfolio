import Link from "next/link";
import fr from "@/content/fr";

// not-found receives no params; the site is French only for now.
export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{fr.notFound.title}</h1>
      <p className="mt-3 text-muted">{fr.notFound.text}</p>
      <Link href="/" className="mt-8 text-sm font-medium text-accent">
        {fr.notFound.back} →
      </Link>
    </div>
  );
}
