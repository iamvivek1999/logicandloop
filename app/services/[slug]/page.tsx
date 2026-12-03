import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { groupName, serviceBySlug, servicePhoto, services, type Service } from "@/lib/services";
import { hasCover } from "@/components/Photo";
import { baseOpenGraph, bookingHref, bookingReady, site } from "@/lib/site";
import Faq from "@/components/fx/Faq";
import { searchTitle } from "@/lib/search-titles";
import { ArrowButton, HeroV2 } from "@/components/v2/parts";
import { CheckListV2, RowTable, SectionV2, StepsV2 } from "@/components/v2/kit";
import ServiceFigure from "@/components/v2/ServiceFigure";
import "@/app/v2-pages-b.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  const description = `${s.short} ${s.intro}`.slice(0, 160);
  return { title: searchTitle(s), description, openGraph: { ...baseOpenGraph, title: `${s.name} | ${site.name}`, description } };
}

// The four stages most services follow; a service can set its own in lib/services.ts.
const defaultSteps: [string, string][] = [
  ["Understand", "A working session on goals, users and constraints. You get a written scope and a fixed quote."],
  ["Design", "Flows and screens, or an architecture plan, signed off before the build."],
  ["Build", "Weekly demos on a live link, so you can steer early."],
  ["Launch & improve", "We ship, measure and keep improving, or hand over with full docs."],
];

type Props = { s: Service; prev: Service; next: Service; related: (Service | undefined)[] };

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const i = services.findIndex((x) => x.slug === s.slug);
  const prev = services[(i - 1 + services.length) % services.length];
  const next = services[(i + 1) % services.length];
  const related = s.related.map(serviceBySlug).filter(Boolean);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}` },
    ],
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: `${s.short} ${s.intro}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: "Worldwide",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, serviceJsonLd]) }} />
      <NewHead s={s} />
      <NewBody s={s} prev={prev} next={next} related={related} />
      <CtaBand topic={s.slug} />
    </>
  );
}

/* New header and body, the industries-style redesign. */
function NewHead({ s }: { s: Service }) {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: s.name }]}
      kicker={groupName(s.group)}
      title={s.name}
      intro={s.intro}
      cta="Tell us your business problem"
      ctaHref={`/contact?topic=${s.slug}`}
      image={hasCover(s.slug) ? { cover: s.slug } : { photo: servicePhoto(s) }}
      footnote={<p className="v2-stack"><span>Usual stack</span>{s.stack.map((t) => <b key={t}>{t}</b>)}</p>}
    />
  );
}

function NewBody({ s, prev, next, related }: Props) {
  const paired = related.filter((r) => r !== undefined);
  return (
    <>
      <SectionV2 id="get" align="left" title="What you get">
        <div className="v2-getfig">
          <div className="v2x-checks2"><CheckListV2 items={s.deliverables} /></div>
          <ServiceFigure slug={s.slug} label={`Line drawing for ${s.name}`} />
        </div>
      </SectionV2>

      <SectionV2 id="runs" tone="mist" align="left" title="How it runs">
        <StepsV2 steps={(s.steps ?? defaultSteps).map(([h, p]) => ({ h, p }))} />
      </SectionV2>

      <SectionV2 id="summary" tone="sage" align="left" kicker="Service summary" title="At a glance">
        <dl className="v2x-sheet">
          <div><dt>Typical timeline</dt><dd>{s.timeline}</dd></div>
          <div><dt>How we charge</dt><dd>{s.engagement}</dd></div>
          <div>
            <dt>Usual stack</dt>
            <dd className="v2x-chips">{s.stack.map((t) => <span key={t}>{t}</span>)}</dd>
          </div>
        </dl>
        <div className="v2x-actions">
          <ArrowButton href={`/contact?topic=${s.slug}`}>Get a fixed quote</ArrowButton>
          <span className="v2x-ab-line"><ArrowButton href={bookingHref} tone="light" external={bookingReady}>Book a 30-minute call</ArrowButton></span>
        </div>
        {(s.group === "automate" || s.group === "ai") && (
          <p className="v2x-note">
            Not sure it is worth automating? <Link href="/hours-calculator">Estimate the hours it could give back</Link>.
          </p>
        )}
      </SectionV2>

      <SectionV2 id="paired" title={paired.length > 0 ? "Often paired with" : undefined} tight={paired.length === 0}>
        {paired.length > 0 && (
          <RowTable rows={paired.map((r) => ({ href: `/services/${r.slug}`, icon: r.group, name: r.name, text: r.short, chips: [r.timeline] }))} />
        )}
        <nav className={`v2x-pager${paired.length > 0 ? " v2x-pager--gap" : ""}`} aria-label="More services">
          <Link href={`/services/${prev.slug}`}><small>Previous service</small><strong>{prev.name}</strong></Link>
          <Link href={`/services/${next.slug}`}><small>Next service</small><strong>{next.name}</strong></Link>
        </nav>
      </SectionV2>

      <SectionV2 id="faq" tone="mist" title="Questions">
        <div className="v2-faq"><Faq items={s.faqs} /></div>
      </SectionV2>
    </>
  );
}
