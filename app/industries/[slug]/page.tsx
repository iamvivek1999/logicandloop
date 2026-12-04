import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { hasCover } from "@/components/Photo";
import Faq from "@/components/fx/Faq";
import { industries, industryBySlug } from "@/lib/industries";
import { serviceBySlug } from "@/lib/services";
import { baseOpenGraph, site } from "@/lib/site";
import { CtaSlim, HeroV2 } from "@/components/v2/parts";
import { CheckListV2, RowTable, SectionV2, SplitV2, StepsV2 } from "@/components/v2/kit";
import type { Industry } from "@/lib/industries";
import Cta from "@/components/Cta";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = industryBySlug((await params).slug);
  if (!ind) return {};
  const description = `${ind.short} ${ind.intro}`.slice(0, 160);
  return { title: `AI agents and automation for ${ind.name.toLowerCase()}`, description, openGraph: { ...baseOpenGraph, title: `${ind.name} | ${site.name}`, description } };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = industryBySlug((await params).slug);
  if (!ind) notFound();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Industries", item: `${site.url}/industries` },
        { "@type": "ListItem", position: 3, name: ind.name, item: `${site.url}/industries/${ind.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ind.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NewHead ind={ind} />
      <NewBody ind={ind} />
      <CtaBand title={`Let's look at your ${ind.slug === "startups" ? "roadmap" : "enquiries"}.`} text="A 30-minute call tells you what we'd automate or build first, what it would take and roughly what it would cost." />
    </>
  );
}

const relatedOf = (ind: Industry) => ind.services.map(serviceBySlug).filter((s) => s !== undefined);

function Chat({ ind }: { ind: Industry }) {
  return (
    <div className="ind-chat" aria-label="Sample conversation">
      <p className="ind-chat__head"><b>Sample conversation</b><small>Fictional business</small></p>
      {ind.flow.map((l, n) => <p key={n} className={`ind-chat__m ind-chat__m--${l.k}`}>{l.t}</p>)}
    </div>
  );
}

/* New header and body, the industries-style redesign. */
function NewHead({ ind }: { ind: Industry }) {
  return (
    <HeroV2
      crumbs={[{ href: "/industries", label: "Industries" }, { label: ind.name }]}
      title={ind.h1}
      intro={ind.intro}
      cta="Tell us your business problem"
      ctaHref="/contact"
      image={hasCover(ind.slug) ? { cover: ind.slug } : { photo: ind.photo }}
    />
  );
}

function NewBody({ ind }: { ind: Industry }) {
  const related = relatedOf(ind);
  return (
    <>
      <SectionV2 id="pains" kicker="Where time goes" title="The routine work that costs you the most.">
        <StepsV2 steps={ind.pains} />
      </SectionV2>

      <SectionV2 tone="sage" id="flow">
        <SplitV2 kicker="How it runs with Minute One" title="From first message to a booked next step." media={<Chat ind={ind} />}>
          <CheckListV2 items={ind.wins} />
          <Cta href="/products/minute-one">See Minute One</Cta>
        </SplitV2>
      </SectionV2>

      <CtaSlim title="Bring the lead sheet, or just the gut feeling." text="Some teams know exactly where enquiries drop. Others only sense that something leaks. Either is enough for a first call." />

      <SectionV2 id="next" kicker="What usually follows" title="Services teams like yours add next.">
        <RowTable rows={related.map((s) => ({ href: `/services/${s.slug}`, name: s.name, text: s.short, chips: [s.timeline] }))} />
      </SectionV2>

      <SectionV2 id="faq" tone="mist" title="Questions">
        <div className="v2-faq"><Faq items={ind.faqs} /></div>
      </SectionV2>
    </>
  );
}
