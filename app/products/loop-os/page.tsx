import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import CtaBand from "@/components/CtaBand";
import LoopStage from "@/components/scenes/LoopStage";
import Faq from "@/components/fx/Faq";
import { HeroV2 } from "@/components/v2/parts";
import { CheckListV2, RowTable, SectionV2, StatsV2, StepsV2, type IconName } from "@/components/v2/kit";
import "@/app/zen.css";
import "@/app/v2-pages-c.css";
import Cta from "@/components/Cta";

const description =
  "Loop OS gives your team a crew of AI agents and the harness that runs them safely on your tools and data. Licensed per team, in our cloud or yours.";

export const metadata: Metadata = {
  title: "Loop OS: your own crew of AI agents, licensed",
  description,
  openGraph: { ...baseOpenGraph, title: "Loop OS: your own crew of AI agents, licensed", description },
};

const harness = [
  { h: "Agents with defined jobs", p: "Research, sales briefs, content, reporting, ops and support. Each has a clear role, tools and limits, not a blank chat box." },
  { h: "Workflows, encoded once", p: "The routines your team repeats, like a pre-call brief or a weekly client news digest, written down once and run on schedule or on demand." },
  { h: "Connected to your tools", p: "Email, calendar, Drive, Sheets, CRM, Slack and WhatsApp through official connectors, so agents work on real data." },
  { h: "Permissions and approvals", p: "Decide what each agent may read, write or send. Anything sensitive waits for a person to approve it." },
  { h: "Memory and audit log", p: "Agents remember your context across runs, and every action is logged with who asked, what ran and what changed." },
  { h: "Your choice of model", p: "Works with Claude, GPT and Gemini. Switch models per agent as prices and quality change." },
];

const plans = [
  {
    name: "Team",
    who: "For teams of 5–25 who want to start fast.",
    items: ["Hosted in our cloud", "Six ready-made agents", "Standard connectors", "Email support"],
    cta: "Join early access",
  },
  {
    name: "Business",
    who: "For companies that want agents built around their own process.",
    items: ["Everything in Team", "Custom workflows built by us", "Custom connectors to your systems", "Onboarding and training", "Priority support"],
    cta: "Talk to us",
    mark: true,
  },
  {
    name: "Self-hosted",
    who: "For teams whose data can't leave their own infrastructure.",
    items: ["Licence to run the harness on your cloud or servers", "Your own model keys", "Deployment and hardening support", "Annual licence with updates"],
    cta: "Request details",
  },
];

const promises = [
  { n: "6", u: "agents", p: "ready-made on the Team plan: research, sales, content, reporting, ops, support" },
  { n: "3", u: "model families", p: "Claude, GPT and Gemini, switchable per agent" },
  { n: "100%", u: "", p: "of agent actions logged: who asked, what ran, what changed" },
  { n: "2", u: "ways to host", p: "in our cloud, or self-hosted on yours" },
];
const loop = [
  { h: "Triggered", p: "On a schedule, by an event in your tools, or when someone asks." },
  { h: "Works the job", p: "Reads real data through official connectors, inside its permissions." },
  { h: "Waits for approval", p: "Anything sensitive pauses for a person before it's sent or changed." },
  { h: "Logs and remembers", p: "Every action recorded; context carried into the next run." },
];

const faqs = [
  { q: "Is this a chatbot?", a: "No. A chatbot waits for questions. Loop OS agents run defined jobs on your tools, on a schedule or when triggered, and report back." },
  { q: "Is our data used to train AI models?", a: "No. Loop OS uses API terms where your data isn't used for training, and the self-hosted licence keeps everything on your infrastructure." },
  { q: "When can we start?", a: "Loop OS is in early access. We're onboarding a small number of teams and building the first workflows alongside them." },
];

export default function LoopOS() {
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Loop OS",
    applicationCategory: "BusinessApplication",
    description: "A crew of AI agents and a harness that runs them safely on company tools and data.",
    creator: { "@type": "Organization", name: "Logic & Loop" },
    offers: { "@type": "Offer", availability: "https://schema.org/PreOrder" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <NewHead />
      <NewBody />
    </>
  );
}

/** The closing band. */
function Closing() {
  return <CtaBand title="Put a crew of agents to work." text="Tell us the three tasks your team repeats most. We'll show you how Loop OS would run them." topic="loop-os" />;
}

const harnessIcons: IconName[] = ["people", "automate", "globe", "shield", "doc", "spark"];

/* New header and body, the industries-style redesign. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Products" }, { label: "Loop OS" }]}
      kicker="Loop OS: early access"
      title="Your own crew of AI agents, licensed."
      intro="Loop OS gives your team agents with real jobs, plus the harness that runs them safely on your tools and data. Licensed per team, in our cloud or yours."
      cta="Join early access"
      ctaHref="/contact?topic=loop-os"
      secondary={{ href: "#licences", label: "See licence options" }}
      image={{ cover: "loop-os" }}
      stats={[]}
      footnote={<p className="v2x-fine">Permissions and approvals, a full audit log, and your choice of model.</p>}
    />
  );
}

function NewBody() {
  return (
    <>
      <SectionV2 tone="mist" tight kicker="What comes with it" align="left">
        <StatsV2 items={promises.map((x) => ({ n: x.u ? `${x.n} ${x.u}` : x.n, p: x.p }))} />
      </SectionV2>

      <SectionV2 id="los-loop" tone="night" kicker="How an agent runs" title="Every run follows the same safe loop." intro="Not a blank chat box: a defined job, real connections, limits and a record of everything it does." align="left">
        <div className="v2x-duo">
          <StepsV2 steps={loop} />
          <div className="v2x-stage"><LoopStage /></div>
        </div>
      </SectionV2>

      <SectionV2 id="los-harness" kicker="The harness" title="The agents are the easy part. The harness is the product." intro="Anyone can open a chat window. Loop OS is the layer that makes agents dependable at work.">
        <RowTable rows={harness.map((f, n) => ({ icon: harnessIcons[n], name: f.h, text: f.p }))} />
      </SectionV2>

      <SectionV2 id="licences" tone="sage" kicker="Licences" title="Three ways to license it." intro="Pricing is set per team during early access. Tell us your team size and tools and we'll send a quote.">
        <div className="v2x-plans">
          {plans.map((p) => (
            <article key={p.name} className={`v2x-plan${p.mark ? " is-mark" : ""}`}>
              {p.mark && <span className="v2x-plan__tag">Recommended</span>}
              <h3 className="v2-serif">{p.name}</h3>
              <p className="v2x-plan__for">{p.who}</p>
              <p className="v2x-plan__price v2-serif">Quote per team<small>{p.name === "Self-hosted" ? "annual licence with updates" : "during early access"}</small></p>
              <CheckListV2 items={p.items} />
              <div className="v2x-plan__go"><Cta href="/contact?topic=loop-os">{p.cta}</Cta></div>
            </article>
          ))}
        </div>
      </SectionV2>

      <SectionV2 id="los-faq" tone="mist" kicker="FAQ" title="Questions." action={{ href: "/faq", label: "View all FAQs" }}>
        <div className="v2-faq"><Faq items={faqs} /></div>
      </SectionV2>

      <Closing />
    </>
  );
}
