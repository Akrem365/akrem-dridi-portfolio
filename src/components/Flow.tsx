import type { FlowStep } from "@/content/en";

function Box({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2.5 text-center text-sm leading-snug ${
        strong ? "border-accent bg-accent-soft text-ink font-medium" : "border-line bg-surface text-ink"
      }`}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex justify-center text-muted" aria-hidden="true">
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 1v17m0 0-5-5m5 5 5-5" />
      </svg>
    </div>
  );
}

// Vertical pipeline diagram; array steps render as parallel branches.
export default function Flow({ steps, caption }: { steps: FlowStep[]; caption: string }) {
  return (
    <figure className="rounded-2xl border border-line bg-bg p-4 sm:p-6">
      <ol className="mx-auto flex max-w-xl flex-col gap-1.5">
        {steps.map((step, i) => (
          <li key={i} className="flex flex-col gap-1.5">
            {i > 0 && <Arrow />}
            {Array.isArray(step) ? (
              <ul className={`grid gap-2 ${step.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {step.map((s) => (
                  <li key={s}>
                    <Box>{s}</Box>
                  </li>
                ))}
              </ul>
            ) : (
              <Box strong={i === 0 || i === steps.length - 1}>{step}</Box>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
