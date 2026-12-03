import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/fx/Faq";
import { HoursCalc } from "@/components/HomeParts";
import { baseOpenGraph, bookingHref, bookingReady, site } from "@/lib/site";
import { ArrowButton, HeroV2 } from "@/components/v2/parts";
import { CheckListV2, RowTable, SectionV2, type IconName } from "@/components/v2/kit";
import "@/app/zen.css";
import "@/app/v2-pages-b.css";

const description =
  "How Logic & Loop prices its work: fixed-scope projects, monthly plans, a pay-on-results Minute One pilot and per-drive or yearly talent assessment. A written scope and a clear price before any work starts.";

export const metadata: Metadata = {
  title: "Pricing",
  description,
  openGraph: { ...baseOpenGraph, title: "Pricing | Logic & Loop", description },
};

/**
 * How we price. Engagement models instead of seat prices, since we sell
 * services. No rupee figures: each model says how the number is set.
 */
const tiers = [
  {
    name: "Fixed-scope project", for: "A defined build: an app, website, integration or automation.",
    price: "Fixed quote", note: "after a one-week scoping",
    items: ["Written scope and a fixed quote", "Clickable design before the build", "Demo on a live link every week", "Code and accounts in your name", "Handover docs and a recorded walkthrough"],
    cta: "Get a fixed quote", href: "/contact",
  },
  {
    name: "Monthly plan", pop: true, for: "Products and operations that keep improving after launch.",
    price: "Monthly retainer", note: "no long lock-in",
    items: ["Everything in a project, plus:", "A standing team that ships every week", "One outcome number, reported weekly", "Priority fixes and monitoring", "Change direction month to month"],
    cta: "Plan a monthly team", href: "/contact",
  },
  {
    name: "Minute One pilot", for: "Teams that depend on fast lead response.",
    price: "Pay on results", note: "60-day founding pilot",
    items: ["Free lead-response audit first", "WhatsApp replies within a minute", "Lead qualifying and bookings", "60 days; you pay only if qualified next steps go up"],
    cta: "Get the free audit", href: "/products/minute-one",
  },
  {
    name: "Talent assessment", for: "Employers hiring from campuses or off-campus.",
    price: "Per drive or yearly", note: "your platform or ours",
    items: ["Online assessment only, or the whole drive", "Question banks and proctoring", "Ranked shortlist after every drive", "Yearly contracts for repeat hiring"],
    cta: "Plan a drive", href: "/services/online-assessments",
  },
];
const addonIcons: IconName[] = ["shield", "people", "education"];
const addons = [
  { b: "Maintenance & AMC", s: "Updates, monitoring and fixes for software you already run.", href: "/services/maintenance-amc" },
  { b: "Dedicated developers", s: "Engineers who join your team for a month or more.", href: "/services/dedicated-developers" },
  { b: "AI training & workshops", s: "Hands-on sessions so your team uses AI well, safely.", href: "/services/ai-training-workshops" },
];
const qa = [
  { q: "How is pricing structured?", a: "Every engagement starts with a working session and a written scope. Builds are quoted as a fixed price per phase; ongoing work runs on a monthly plan; Minute One starts with a pay-on-results pilot; talent assessment is priced per drive or on a yearly contract." },
  { q: "Is the first call free?", a: "Yes. The 30-minute call is free, and so is the Minute One lead-response audit." },
  { q: "What happens if the scope changes?", a: "You hear about it before the invoice does. We write down the change, what it adds or removes and the new number, and you decide whether to go ahead." },
  { q: "Can we start small?", a: "Yes. Many clients start with one workflow automation or a Minute One pilot, then add more once the first loop is paying for itself." },
  { q: "Who owns the code and accounts?", a: "You do, from day one: the repository, cloud accounts and domains are in your name." },
];

export default function Pricing() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Pricing", item: `${site.url}/pricing` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: qa.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NewHead />
      <NewBody />
      <CtaBand title="Get a number for your project." text="A 30-minute call tells you which way of working fits, what it would take and roughly what it would cost." />
    </>
  );
}

/* New header and body, the industries-style redesign. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Pricing" }]}
      title="Know the number before work starts."
      intro="We sell outcomes, not seats. Pick the way of working that fits; every option starts with a written scope and a clear price."
      cta="Get a fixed quote"
      ctaHref="/contact"
      secondary={{ href: bookingHref, label: "Book a free 30-minute call", external: bookingReady }}
      image={{ photo: "desk-laptop" }}
    />
  );
}

function NewBody() {
  return (
    <>
      <SectionV2 id="ways" title="Ways to work with us.">
        <div className="v2x-tiers">
          {tiers.map((t) => (
            <article key={t.name} className={`v2x-tier${t.pop ? " is-pop" : ""}`}>
              {t.pop && <span className="v2x-tier__pop">Recommended</span>}
              <h3 className="v2-serif">{t.name}</h3>
              <p className="v2x-tier__for">{t.for}</p>
              <p className="v2x-tier__price">{t.price}<small>{t.note}</small></p>
              <CheckListV2 items={t.items} />
              <div className={`v2x-tier__cta${t.pop ? "" : " v2x-ab-line"}`}>
                <ArrowButton href={t.href} tone={t.pop ? "dark" : "light"}>{t.cta}</ArrowButton>
              </div>
            </article>
          ))}
        </div>
        <p className="v2x-more">Not sure which fits? <a className="v2x-link" href={bookingHref}>Book a free 30-minute call</a> and we&rsquo;ll tell you.</p>
      </SectionV2>

      <SectionV2 id="addons" tone="mist" align="left" kicker="Add-ons" title="Add what you need, when you need it.">
        <RowTable rows={addons.map((a, i) => ({ href: a.href, icon: addonIcons[i], name: a.b, text: a.s, chips: ["Learn more"] }))} />
      </SectionV2>

      <SectionV2 id="startups" tone="night">
        <div className="v2x-band">
          <div>
            <p className="v2-s__kicker">Logic &amp; Loop for Startups</p>
            <h2 id="startups-h" className="v2-serif v2-s__h">Early-stage? Start with a free architecture review.</h2>
            <p>We review your plan, tell you what to build first and what to skip, and quote a fixed-price MVP if you want us to build it.</p>
          </div>
          <ArrowButton href="/contact?topic=mvp-for-startups" tone="light">Apply for a review</ArrowButton>
        </div>
      </SectionV2>

      <SectionV2 id="calc" kicker="See what you could save" title="How much repetitive work could your team hand off?">
        <HoursCalc />
      </SectionV2>

      <SectionV2 id="faq" tone="mist" kicker="FAQ" title="Pricing questions, answered.">
        <div className="v2-faq"><Faq items={qa} /></div>
      </SectionV2>
    </>
  );
}
