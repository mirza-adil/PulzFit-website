import { type ReactNode } from "react";
import { AlertTriangle, Check, X } from "lucide-react";

/** A question-style H2 section in a feature guide. */
export function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 pt-14">
      <h2 className="font-display text-3xl font-bold tracking-tight text-pulz-900 text-balance sm:text-4xl">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg [&_strong]:font-semibold [&_strong]:text-pulz-900">
        {children}
      </div>
    </section>
  );
}

/** Two cards: what a feature can and can't do. */
export function CanCannot({ can, cannot }: { can: string[]; cannot: string[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="rounded-2xl border border-pulz-200 bg-white p-5 shadow-card">
        <h3 className="font-display text-lg font-semibold text-pulz-900">It can</h3>
        <ul className="mt-3 space-y-2.5 text-sm">
          {can.map((t, i) => (
            <li key={i} className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-pulz-ink" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-pulz-200 bg-white p-5 shadow-card">
        <h3 className="font-display text-lg font-semibold text-pulz-900">It can't</h3>
        <ul className="mt-3 space-y-2.5 text-sm">
          {cannot.map((t, i) => (
            <li key={i} className="flex gap-2.5">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Emergency notice shown on every health guide. */
export function EmergencyNote() {
  return (
    <aside
      aria-label="Medical emergencies"
      className="mt-14 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm leading-relaxed text-red-900"
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <p>
        <strong className="font-semibold">In an emergency, don't wait for a reading.</strong> If you
        think you or someone else needs urgent medical help, call your local emergency number (112
        in Finland and across the EU) straight away. PulzFit is a wellness device and can't detect
        or rule out a medical emergency.
      </p>
    </aside>
  );
}
