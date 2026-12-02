import { type ReactNode } from "react";
import { AlertTriangle, ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { allGuides } from "@/data/guides";
import { launch } from "@/lib/launch";
import { clinicalReviewer, clinicalReviewerCredentials, guideAuthor } from "@/data/company";
import { formatGuideDate } from "@/lib/date";
import { isFilled } from "@/lib/placeholder";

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

/** A YYYY-MM-DD date as "3 December 2026". */
function BylineDate({ date }: { date: string }) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? <time dateTime={date}>{formatGuideDate(date)}</time> : <>{date}</>;
}

/**
 * Author, medical reviewer and dates for a health guide. Only filled fields render:
 * until the author, reviewer and publish date exist it shows just "Updated <date>".
 */
export function GuideByline({ published, updated }: { published: string; updated: string }) {
  const reviewer = isFilled(clinicalReviewer)
    ? [clinicalReviewer, clinicalReviewerCredentials].filter(isFilled).join(", ")
    : "";
  const rows = [
    { label: "Author", value: isFilled(guideAuthor) ? guideAuthor : null },
    { label: "Medically reviewed by", value: reviewer || null },
    { label: "Published", value: isFilled(published) ? <BylineDate date={published} /> : null },
    { label: "Updated", value: isFilled(updated) ? <BylineDate date={updated} /> : null },
  ].filter((r) => r.value !== null);
  if (rows.length === 0) return null;

  if (rows.length === 1) {
    return (
      <p className="mt-6 text-sm text-muted-foreground">
        {rows[0].label} {rows[0].value}
      </p>
    );
  }
  return (
    <dl className="mt-8 grid gap-x-8 gap-y-3 rounded-2xl border border-pulz-200 bg-white/70 p-5 text-sm sm:grid-cols-2">
      {rows.map((r) => (
        <div key={r.label}>
          <dt className="text-xs uppercase tracking-wider text-muted-foreground">{r.label}</dt>
          <dd className="mt-0.5 font-medium text-pulz-900">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered source list at the end of a health guide. */
export function GuideSources({ sources }: { sources: string[] }) {
  // Hidden until real sources replace the TODO_SOURCES placeholder
  const filled = sources.filter(isFilled);
  if (filled.length === 0) return null;
  return (
    <Block id="sources" title="Sources">
      <ol className="list-decimal space-y-2 pl-6 text-base">
        {filled.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </Block>
  );
}

/** FAQ block: question as H3, answer as a paragraph (no FAQPage schema). */
export function GuideFaq({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  return (
    <Block id="faq" title={title}>
      <div className="space-y-6">
        {items.map((f, i) => (
          <div key={i}>
            <h3 className="font-display text-lg font-semibold text-pulz-900">{f.question}</h3>
            <p className="mt-2">{f.answer}</p>
          </div>
        ))}
      </div>
    </Block>
  );
}

/**
 * Related guides, the main CTA and the wellness disclaimer. Only published guides are
 * linked, so readers never land on a page that is still placeholder copy.
 */
export function GuideExplore({ currentSlug }: { currentSlug: string }) {
  const related = allGuides.filter((g) => g.published && g.slug !== currentSlug);
  return (
    <section className="pt-14" aria-labelledby="related">
      <h2 id="related" className="font-display text-2xl font-bold tracking-tight text-pulz-900">
        Explore more
      </h2>
      {related.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base">
          {related.map((g) => (
            <li key={g.slug}>
              <a
                href={`/features/${g.slug}/`}
                className="font-medium text-pulz-ink underline decoration-pulz-300 underline-offset-4 hover:decoration-pulz-ink"
              >
                {g.crumb} guide
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button variant="outline" asChild>
          <a href="/features/">All PulzFit features</a>
        </Button>
        <Button variant="outline" asChild>
          <a href="/#pricing">Plans and pricing</a>
        </Button>
        <Button variant="gradient" asChild>
          <a href="#contact" className="font-bold">
            {launch.cta} <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
      <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
        PulzFit is a wellness device. It is not a medical device and is not intended to diagnose,
        treat, cure or prevent any disease. Pre-release specifications.
      </p>
    </section>
  );
}
