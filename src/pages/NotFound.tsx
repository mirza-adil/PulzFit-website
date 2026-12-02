import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { launch } from "@/lib/launch";

const links = [
  { label: "Home", href: "/", description: "Meet the PulzFit screenless health bracelet." },
  { label: "All features", href: "/features/", description: "Everything PulzFit tracks, from ECG to sleep." },
  { label: "ECG guide", href: "/features/ecg/", description: "How the single-lead ECG works and what it can detect." },
];

/** Served as dist/404.html (nginx error_page 404). Kept out of search via noindex. */
export function NotFound() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-28 md:pt-36">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-pulz-300/30 blur-[140px]" />
        <div className="container">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            We couldn't find that page
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            The link may be old, or the page may have moved. Try one of these instead, or sign up
            below to hear when PulzFit ships.
          </p>
  
          <ul className="mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group flex h-full flex-col rounded-2xl border border-pulz-200 bg-white p-5 shadow-card transition-colors hover:border-pulz-400"
                >
                  <span className="flex items-center gap-2 font-display text-lg font-bold text-pulz-900">
                    {l.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.description}</span>
                </a>
              </li>
            ))}
          </ul>
  
          <Button variant="gradient" size="lg" className="mt-10" asChild>
            <a href="#contact" className="font-bold">
              {launch.cta} <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
    </section>
    <ContactCTA />
    </>
  );
}
