import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  Block,
  CanCannot,
  EmergencyNote,
  GuideByline,
  GuideExplore,
  GuideFaq,
  GuideSources,
} from "@/components/guide/GuideParts";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { guides, type GuideSection } from "@/data/guides";
import { usePath } from "@/lib/route";

function Section({ section }: { section: GuideSection }) {
  return (
    <Block id={section.id} title={section.title}>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </Block>
  );
}

/**
 * Feature guide template, modelled on /features/ecg/. Content comes from
 * src/data/guides.ts; the route adds BreadcrumbList + MedicalWebPage JSON-LD.
 */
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
          <span className="eyebrow mt-8">Feature guide</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {guide.h1}
          </h1>
          {/* Definition-first: the opening paragraph answers "what is it?" */}
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{guide.intro}</p>
          <GuideByline published={guide.datePublished} updated={guide.updated} />
        </div>
      </section>

      <div className="container max-w-3xl pb-20 md:pb-28">
        <Section section={guide.whatIs} />
        <Section section={guide.howItWorks} />

        <Block id="can-cannot" title={guide.canCannotTitle}>
          <CanCannot can={guide.can} cannot={guide.cannot} />
        </Block>

        <Section section={guide.whenToSeeDoctor} />

        <GuideFaq title={`${guide.crumb} FAQ`} items={guide.faq} />

        <GuideSources sources={guide.sources} />

        <EmergencyNote />

        <GuideExplore currentSlug={guide.slug} />
      </div>

      <ContactCTA />
    </>
  );
}
