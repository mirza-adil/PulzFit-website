import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Block, CanCannot, EmergencyNote } from "@/components/guide/GuideParts";
import { formatGuideDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { guides, type GuideSection } from "@/data/guides";
import { launch } from "@/lib/launch";
import { usePath } from "@/lib/route";

function Sections({ items }: { items: GuideSection[] }) {
  return (
    <>
      {items.map((s) => (
        <Block key={s.id} id={s.id} title={s.title}>
          {s.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Block>
      ))}
    </>
  );
}

/** Feature guide template, modelled on /features/ecg/. Content comes from src/data/guides.ts. */
export function FeatureGuide() {
  const path = usePath();
  const guide = guides.find((g) => `/features/${g.slug}/` === path);
  if (!guide) return null;

  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-28 md:pb-16 md:pt-36">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-pulz-300/30 blur-[140px]" />
        <div className="container max-w-3xl">
          <Breadcrumbs
            items={[{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }, { name: guide.crumb }]}
          />
          <span className="eyebrow mt-8">
            <span>
              Feature guide · Updated <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>
            </span>
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {guide.h1}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{guide.intro}</p>
        </div>
      </section>

      <div className="container max-w-3xl pb-20 md:pb-28">
        <Sections items={guide.sections} />

        <Block id="can-cannot" title={guide.canCannotTitle}>
          <CanCannot can={guide.can} cannot={guide.cannot} />
        </Block>

        <Sections items={guide.moreSections} />

        <EmergencyNote />

        <section className="pt-14" aria-labelledby="related">
          <h2 id="related" className="font-display text-2xl font-bold tracking-tight text-pulz-900">
            Explore more
          </h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
      </div>

      <ContactCTA />
    </>
  );
}
