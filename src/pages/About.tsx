import { Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Block } from "@/components/guide/GuideParts";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { company } from "@/data/company";
import { PUBLIC_EMAIL } from "@/lib/config";

const details = [
  { label: "Legal entity", value: company.legalName },
  { label: "Business ID (Y-tunnus)", value: company.businessId },
  {
    label: "Registered address",
    value: `${company.address.street}, ${company.address.postalCode} ${company.address.city}, Finland`,
  },
];

export function About() {
  return (
    <>
      <section className="relative overflow-hidden pb-6 pt-28 md:pt-36">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-pulz-300/30 blur-[140px]" />
        <div className="container max-w-3xl">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About" }]} />
          <h1 className="mt-8 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            About PulzFit
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{company.aboutIntro}</p>
        </div>
      </section>

      <div className="container max-w-3xl pb-20 md:pb-28">
        <Block id="story" title="Our story">
          <p>{company.story}</p>
        </Block>

        <Block id="team" title="Team">
          <div className="rounded-2xl border border-pulz-200 bg-white p-6 shadow-card">
            <h3 className="font-display text-xl font-semibold text-pulz-900">{company.founder.name}</h3>
            <p className="text-sm font-medium text-pulz-ink">{company.founder.role}</p>
            <p className="mt-3 text-base">{company.founder.bio}</p>
          </div>
        </Block>

        <Block id="company" title="Company details">
          <dl className="divide-y divide-pulz-200 overflow-hidden rounded-2xl border border-pulz-200 bg-white text-base">
            {details.map((d) => (
              <div key={d.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
                <dt className="font-medium text-pulz-900">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </Block>

        {PUBLIC_EMAIL && (
          <Block id="contact-us" title="Contact">
            <p>
              For press, partnerships or questions about PulzFit, email us and we'll get back to you.
            </p>
            <p>
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                className="inline-flex items-center gap-2 font-medium text-pulz-ink underline decoration-pulz-300 underline-offset-4 hover:decoration-pulz-ink"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {PUBLIC_EMAIL}
              </a>
            </p>
          </Block>
        )}
      </div>

      <ContactCTA />
    </>
  );
}
