"use client";

import { useState, useSyncExternalStore } from "react";
import { emailParts } from "@/lib/site";
import { CheckIcon, CopyIcon, MailIcon } from "./icons";

// The address is assembled in the browser so it never appears in the served HTML.
const subscribe = () => () => {};
const clientEmail = () => `${emailParts.user}@${emailParts.domain}`;
const serverEmail = () => "";

function useEmail() {
  return useSyncExternalStore(subscribe, clientEmail, serverEmail);
}

export function EmailButton({ label, className }: { label: string; className?: string }) {
  const email = useEmail();
  return (
    <a
      href={email ? `mailto:${email}` : undefined}
      onClick={(e) => {
        if (!email) e.preventDefault();
      }}
      className={className}
    >
      <MailIcon />
      {label}
    </a>
  );
}

export function EmailCopy({ copyLabel, copiedLabel }: { copyLabel: string; copiedLabel: string }) {
  const email = useEmail();
  const [copied, setCopied] = useState(false);

  if (!email) return <span className="inline-block h-10" aria-hidden="true" />;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="font-mono text-base text-ink underline decoration-line underline-offset-4 hover:decoration-accent sm:text-lg">
        {email}
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard unavailable; the mailto link still works */
          }
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
}
