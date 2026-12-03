/**
 * The home page in the industries-page design. The dark HeroLoop stays on top
 * (the page-load intro flows into it); everything below it is built from the
 * v2 kit. Copy and links follow components/home (home.tsx and sections.tsx).
 * Each section is exported on its own so app/page.tsx can mix them with the old
 * sections for the design switch; HomeV2Body is everything below the hero.
 * Extra styles: app/v2-home.css (v2x-home- prefix).
 */
import Link from "next/link";
import HeroLoop from "@/components/home/HeroLoop";
import { run } from "@/components/home/sections";
import Photo, { Cover, type PhotoName } from "@/components/Photo";
import { WhatsApp } from "@/components/Icons";
import { ArrowButton, ArrowUR, IndustryTable } from "@/components/v2/parts";
import { IconV2, PhotoCards, RowTable, SectionV2, SplitV2, StatsV2, StepsV2, type IconName } from "@/components/v2/kit";
import { groups, servicesIn } from "@/lib/services";
import { bookingHref, whatsappHref } from "@/lib/site";
import "@/app/v2-home.css";

const pledges = [
  { n: "1 working day", p: "to reply to every enquiry, by a person" },
  { n: "1 week", p: "from first call to a written scope and a fixed quote" },
  { n: "7 days", p: "between demos, always on a live link" },
  { n: "100%", p: "of the code, cloud accounts and domains in your name" },
];

const offers = [
  {
    tag: "Lead response", name: "Minute One", for: "Real estate, clinics, education, service businesses",
    h: "Every enquiry answered on WhatsApp within a minute.", time: "Live in about 2 weeks", start: "Starts with a free lead-response audit",
    href: "/products/minute-one", cta: "Get the free audit", icon: "chat",
  },
  {
    tag: "AI & automation", name: "Automation sprint", for: "Operations, sales and finance teams",
    h: "One costly manual workflow, automated end to end.", time: "1–4 weeks", start: "Fixed scope and fixed quote",
    href: "/services/workflow-automation", cta: "See how a sprint runs", icon: "automate",
  },
  {
    tag: "Product build", name: "MVP build", for: "Founders and new business lines",
    h: "From idea to a launched product your users can pay for.", time: "6–10 weeks", start: "Fixed price, fixed timeline",
    href: "/services/mvp-for-startups", cta: "See the MVP build", icon: "rocket",
  },
] as const;

const groupPhoto: Partial<Record<string, PhotoName>> = { build: "team-laptops", ai: "analytics-dashboard", automate: "workflow-automation", advise: "team-whiteboard" };

const agents: { h: string; p: string; tags: string[]; href: string; icon: IconName }[] = [
  { h: "Agents that talk", p: "Chat and WhatsApp agents that answer, qualify, book and follow up, in your voice, at any hour.", tags: ["WhatsApp replies", "Lead qualifying", "Bookings"], href: "/services/ai-agents-chatbots", icon: "chat" },
  { h: "Agents that read", p: "Turn brochures, manuals, contracts and records into answers your team and customers can simply ask for.", tags: ["Document Q&A", "Extraction", "Search"], href: "/services/llm-rag-integration", icon: "doc" },
  { h: "Agents that run", p: "Workflows that move data between your tools, draft the routine work and wait for a person on anything that matters.", tags: ["CRM updates", "Quotes & invoices", "Approvals"], href: "/services/workflow-automation", icon: "automate" },
];

const compare = [
  ["Price", "Hourly rates, open-ended", "Fixed scope and fixed quote"],
  ["Who builds it", "Juniors behind an account manager", "The engineers who scoped it"],
  ["Seeing progress", "A report at the end of the month", "A demo on a live link every week"],
  ["Ownership", "Code and accounts in the vendor's name", "Everything in your name from day one"],
  ["Contract", "Long lock-in", "Monthly plans"],
  ["AI", "A demo that never reaches customers", "Live agents with a person in the loop"],
];

/** Who we are: the statement and the four pledges. */
export function WhoV2() {
  return (
    <SectionV2
      id="who"
      tone="sage"
      kicker="Who we are"
      title="A technology services company for teams that need software shipped, not slides."
      intro="We write the logic that closes the gaps between your tools, with one accountable team running the whole loop."
    >
      <div className="v2x-home-pledges"><StatsV2 items={pledges} /></div>
    </SectionV2>
  );
}

/** Three flagship offers, with their terms. */
export function OffersV2() {
  return (
    <SectionV2
      id="start"
      kicker="Where most clients start"
      title="Three ways to start this month."
      intro="Each one has a clear scope, a fixed quote and a demo you can click before you commit to more."
      action={{ href: "/pricing", label: "See how we price" }}
    >
      <div className="v2x-home-offers">
        {offers.map((o) => (
          <Link key={o.name} href={o.href} className="v2x-home-offer">
            <span className="v2x-home-offer__top">
              <span className="v2x-home-offer__ico"><IconV2 name={o.icon} size={18} /></span>
              <span>{o.tag}</span>
            </span>
            <h3 className="v2-serif">{o.name}</h3>
            <p className="v2x-home-offer__h">{o.h}</p>
            <dl>
              <div><dt>Best for</dt><dd>{o.for}</dd></div>
              <div><dt>Timeline</dt><dd>{o.time}</dd></div>
              <div><dt>Terms</dt><dd>{o.start}</dd></div>
            </dl>
            <span className="v2x-home-offer__go">{o.cta} <ArrowUR /></span>
          </Link>
        ))}
      </div>
    </SectionV2>
  );
}

/** One dark photo card per practice. */
export function PracticesV2() {
  const practices = groups.filter((g) => g.id !== "hiring");
  return (
    <SectionV2
      id="services"
      tone="mist"
      kicker="Capabilities"
      title="Or pick from 20+ services, organised the way you buy them."
      action={{ href: "/services", label: "Browse all services" }}
    >
      <PhotoCards
        items={practices.map((g) => {
          const items = servicesIn(g.id);
          return {
            href: `/services/${items[0].slug}`,
            title: g.name,
            text: `${g.blurb} ${items.slice(0, 4).map((s) => s.name).join(", ")}.`,
            photo: groupPhoto[g.id] ?? "team-laptops",
          };
        })}
      />
    </SectionV2>
  );
}

/** The three kinds of agents. */
export function AgentsV2() {
  return (
    <SectionV2
      id="ai"
      tone="mist"
      kicker="AI automation & transformation"
      title="Three kinds of agents. One quieter workday."
      intro="Most of what we automate falls into one of three jobs. Most businesses need all three, wired together."
    >
      <RowTable rows={agents.map((a) => ({ href: a.href, icon: a.icon, name: a.h, text: a.p, chips: a.tags }))} />
      <Link href="/hours-calculator" className="v2x-home-calc">
        <span>
          <b className="v2-serif">How much repetitive work could your team hand off?</b>
          <small>Pick a task, describe the effort and see the hours automation could give back.</small>
        </span>
        <span className="v2x-home-calc__go">Open the calculator <ArrowUR /></span>
      </Link>
    </SectionV2>
  );
}

/** The two products. */
export function ProductsV2() {
  return (
    <SectionV2
      id="products"
      kicker="Products"
      title="Products built around the work businesses repeat."
      intro="Minute One handles the front door. Loop OS runs the work behind it. Both start from a real workflow, not a blank chat box."
    >
      <div className="v2x-home-prods">
        <SplitV2
          kicker="Minute One · Lead response"
          title="Turn new enquiries into the next useful conversation."
          media={<Link href="/products/minute-one" aria-label="Minute One"><Cover id="minute-one" /></Link>}
        >
          <p className="v2x-home-badge">Founding pilots open</p>
          <p>Replies on WhatsApp within a minute, answers routine questions, qualifies the lead and books a site visit, consultation, counselling call, demo or discovery call.</p>
          <p className="v2x-home-chips"><span>Real estate</span><span>Clinics</span><span>Education</span><span>Startups</span><span>Services</span></p>
          <ArrowButton href="/products/minute-one">Get a free lead-response audit</ArrowButton>
        </SplitV2>
        <SplitV2
          flip
          kicker="Loop OS · Agent operations"
          title="Run repeatable work with AI agents you can trust."
          media={<Link href="/products/loop-os" aria-label="Loop OS"><Cover id="loop-os" /></Link>}
        >
          <p className="v2x-home-badge">Early access</p>
          <p>Your own crew of agents connected to your tools, with permissions, approvals and an audit trail for every important action.</p>
          <p className="v2x-home-chips"><span>Operations</span><span>Sales</span><span>Support</span><span>Reporting</span></p>
          <ArrowButton href="/products/loop-os">Join early access</ArrowButton>
        </SplitV2>
      </div>
      <p className="v2x-home-note">Need something specific? <Link href="/services">Explore custom systems for your workflow</Link></p>
    </SectionV2>
  );
}

/** Delivery model. */
export function ProcessV2() {
  return (
    <SectionV2
      id="process"
      tone="night"
      kicker="Delivery model"
      title="Short loops, working software early."
      intro="The same four stages for a two-week automation or a six-month platform."
    >
      <StepsV2 steps={run} />
    </SectionV2>
  );
}

/** One accountable team: the photo band as a split. */
export function GlobalV2() {
  return (
    <SectionV2 tone="sage">
      <div className="v2-split">
        <div className="v2-split__copy">
          <h2 className="v2-serif v2-split__h v2x-home-global__h">One accountable team. Clients in any time zone.</h2>
          <div className="v2-split__body">
            <p>Software, AI and automation for businesses that run on their systems every day, wherever their customers are.</p>
          </div>
        </div>
        <div className="v2-split__media"><Photo name="glass-atrium" sizes="(max-width: 900px) 100vw, 50vw" /></div>
      </div>
    </SectionV2>
  );
}

/** Why Logic & Loop: the comparison. */
export function WhyV2() {
  return (
    <SectionV2
      id="why"
      kicker="Why Logic & Loop"
      title="Most vendors bill effort. We answer for outcomes."
      intro="Every engagement is tied to one measurable outcome, like visits booked or hours saved. We report on it every week, and every plan is monthly, so you stay because it works, not because a contract says so."
    >
      <div className="v2x-home-cmp-wrap">
        <table className="v2x-home-cmp">
          <caption className="sr-only">How we compare</caption>
          <thead>
            <tr>
              <th scope="col">What matters</th>
              <th scope="col">What you often get</th>
              <th scope="col">Logic &amp; Loop</th>
            </tr>
          </thead>
          <tbody>
            {compare.map(([k, a, b]) => (
              <tr key={k}>
                <th scope="row" className="v2-serif">{k}</th>
                <td>{a}</td>
                <td><IconV2 name="check" /><span>{b}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="v2x-home-note">Questions before the first call? <Link href="/faq">Read the FAQ</Link></p>
    </SectionV2>
  );
}

/** Closing call to action. */
export function ClosingV2() {
  return (
    <SectionV2
      id="get-started"
      tone="night"
      kicker="Get started"
      title="Too good for busywork."
      intro="Your team is too good to spend the day on busywork. A 30-minute call is enough to tell you whether we’re the right team, what it would take and roughly what it would cost."
    >
      <div className="v2x-home-close">
        <ArrowButton href={bookingHref} tone="light" analytics="booking_click">Book a 30-minute call</ArrowButton>
        <a className="v2x-home-wa" href={whatsappHref()} target="_blank" rel="noopener" data-analytics="whatsapp_click">
          <WhatsApp className="ico" /> WhatsApp us
        </a>
      </div>
    </SectionV2>
  );
}

/** Everything below the hero, so the design switch can pair it with either header. */
export function HomeV2Body() {
  return (
    <>
      <WhoV2 />
      <OffersV2 />
      <PracticesV2 />
      <IndustryTable />
      <AgentsV2 />
      <ProductsV2 />
      <ProcessV2 />
      <GlobalV2 />
      <WhyV2 />
      <ClosingV2 />
    </>
  );
}

export default function HomeV2() {
  return (
    <>
      <HeroLoop />
      <HomeV2Body />
    </>
  );
}
