"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { emailParts } from "@/lib/site";
import { CheckIcon, CopyIcon, ExternalIcon, MailIcon } from "./icons";

// The address is assembled in the browser so it never appears in the served HTML.
const subscribe = () => () => {};
const clientEmail = () => `${emailParts.user}@${emailParts.domain}`;
const serverEmail = () => "";

function useEmail() {
  return useSyncExternalStore(subscribe, clientEmail, serverEmail);
}

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Clipboard API refused (no focus, older browser): fall back to a hidden textarea.
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return { copied, copy };
}

export type EmailLabels = { copy: string; copied: string; gmail: string; mailApp: string };

const pill =
  "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-ink hover:text-ink";

// A mailto: link does nothing when no desktop mail app is set up (common on
// Windows and for Gmail users), so the button opens a small panel instead.
export function EmailButton({
  label,
  labels,
  className,
}: {
  label: string;
  labels: EmailLabels;
  className?: string;
}) {
  const email = useEmail();
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopy(email);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={className}
      >
        <MailIcon />
        {label}
      </button>
      {open && email && (
        <div
          id={panelId}
          className="absolute left-0 top-full z-30 mt-2 w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-4 shadow-lg"
        >
          <p className="select-all break-all font-mono text-sm text-ink">{email}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={copy} className={pill}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
            </button>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
              target="_blank"
              rel="noopener noreferrer"
              className={pill}
            >
              <ExternalIcon />
              {labels.gmail}
            </a>
            <a href={`mailto:${email}`} className={pill}>
              <MailIcon />
              {labels.mailApp}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function EmailCopy({ copyLabel, copiedLabel }: { copyLabel: string; copiedLabel: string }) {
  const email = useEmail();
  const { copied, copy } = useCopy(email);

  if (!email) return <span className="inline-block h-10" aria-hidden="true" />;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="font-mono text-base text-ink underline decoration-line underline-offset-4 hover:decoration-accent sm:text-lg"
      >
        {email}
      </a>
      <button type="button" onClick={copy} className={pill}>
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
}
