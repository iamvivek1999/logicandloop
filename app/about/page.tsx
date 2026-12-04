import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import ScrollWords from "@/components/fx/ScrollWords";
// import Leaders from "@/components/Leaders"; // used by the hidden Leadership section
import CtaBand from "@/components/CtaBand";
import { groups, servicesIn } from "@/lib/services";
import { baseOpenGraph, site, whatsappHref } from "@/lib/site";
import { HeroV2 } from "@/components/v2/parts";
import { PhotoCards, RowTable, SectionV2, StepsV2 } from "@/components/v2/kit";
import "@/app/v2-pages-b.css";

const description =
  "Logic & Loop is a technology services company based in India, delivering software engineering, AI and automation services, with two products of its own: Minute One and Loop OS.";

export const metadata: Metadata = {
  title: { absolute: "About Logic & Loop | Technology services company, India" },
  description,
  openGraph: { ...baseOpenGraph, title: "About Logic & Loop | Technology services company, India", description },
};

const principles = [
  {
    h: "A fixed scope and a fixed quote",
    p: "Every engagement starts with a written scope and a price. If the scope changes, you hear about it before the invoice does.",
  },
  {
    h: "You own what we build",
    p: "On our app builds the repository, cloud accounts and domains are in your name from day one.",
  },
  {
    h: `A reply ${site.replyPromise}`,
    p: "Send a message on WhatsApp or by email. We answer within one working day, usually much faster.",
  },
];

const vision = "A business should spend its people on judgement, not repetition. We're building toward companies where every repeating process, from the first enquiry to the month-end report, runs on its own, reliably, and people get their time back for the work only people can do.";
const nameStory = "The logic is the software we write: the rules, the data and the connections between your tools. The loop is the work your business repeats every day, like answering an enquiry, booking a visit or closing the month. We take that work off people's hands and make it run reliably.";
const minuteOne = "A WhatsApp lead-response agent for real estate developers, premium clinics, education and edtech companies, startups and service businesses. It replies within a minute, answers routine questions, qualifies the lead and books the next step.";
const loopOs = "A crew of AI agents and the harness that runs them safely on your tools and data. In early access.";

export default function About() {
  return (
    <>
      <NewHead />
      <NewBody />
      <CtaBand title="Want to talk about a project?" />
    </>
  );
}

/* New header and body, the industries-style redesign. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      title="About Logic & Loop."
      intro="Logic & Loop is a technology services company based in India. We deliver software engineering, AI and automation services to businesses that run on their software, and we build two products of our own."
      cta="Start a project"
      ctaHref="/contact"
      image={{ photo: "glass-atrium" }}
    />
  );
}

function NewBody() {
  return (
    <>
      <SectionV2 id="vision" tone="night">
        <div className="v2x-vm">
          <h2 className="v2x-vm__label">Our vision</h2>
          <ScrollWords className="v2x-words" text={vision} />
        </div>
        <div className="v2x-vm">
          <h2 className="v2x-vm__label">Our mission</h2>
          <p className="v2x-vm__mission">Engineer the software, AI and automation that run a business&rsquo;s repeating work, and answer for the outcome, not the hours.</p>
        </div>
      </SectionV2>

      <NewSections />
    </>
  );
}

/** The new sections after the vision band, from the name story to the facts. */
function NewSections() {
  const facts: { name: string; text: ReactNode }[] = [
    { name: "Name", text: <>Logic &amp; Loop, also written LogicAndLoop</> },
    { name: "Leadership", text: site.leaders.map((l) => `${l.name} (${l.role})`).join(", ") },
    { name: "Based in", text: "India, working with clients everywhere" },
    { name: "What we do", text: "Technology services: software engineering, AI, automation, and hiring assessments" },
    { name: "Replies", text: site.replyPromise.charAt(0).toUpperCase() + site.replyPromise.slice(1) },
    { name: "Email", text: <a href={`mailto:${site.email}`}>{site.email}</a> },
    { name: "WhatsApp", text: <a href={whatsappHref()} target="_blank" rel="noopener">Message us</a> },
    { name: "Website", text: <a href={site.url}>{site.url.replace(/^https?:\/\//, "")}</a> },
  ];
  return (
    <>
      {/* Leadership section, hidden for now. To bring it back, uncomment this and the Leaders import.
      <SectionV2 id="leadership" kicker="Leadership" title="The people who answer for the work." intro="Every engagement is led by a founder, from the first call to the weekly numbers.">
        <div className="v2x-leaders"><Leaders /></div>
      </SectionV2>
      */}

      <SectionV2 id="name" tone="sage" align="left" title="We write the logic. Your business runs the loop.">
        <ScrollWords className="v2x-words" text={nameStory} />
      </SectionV2>

      <SectionV2 id="capabilities" align="left" title="Capabilities" action={{ href: "/services", label: "See all services" }}>
        <RowTable
          rows={groups.map((g) => ({
            icon: g.id,
            name: g.name,
            text: (
              <>
                {g.blurb}
                <span className="v2x-links">
                  {servicesIn(g.id).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}
                </span>
              </>
            ),
          }))}
        />
      </SectionV2>

      <SectionV2 id="engage" tone="mist" title="How we engage." intro="Plain terms, written down before any work starts.">
        <StepsV2 steps={principles} />
      </SectionV2>

      <SectionV2 id="products" title="Two products of our own." intro="Built around the work businesses repeat every day.">
        <PhotoCards
          cols={2}
          items={[
            { href: "/products/minute-one", title: "Minute One", text: minuteOne, cover: "minute-one" },
            { href: "/products/loop-os", title: "Loop OS", text: loopOs, cover: "loop-os" },
          ]}
        />
      </SectionV2>

      <SectionV2 id="facts" tone="mist" align="left" title="The facts">
        <RowTable rows={facts} />
      </SectionV2>
    </>
  );
}
