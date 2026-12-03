import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { baseOpenGraph, whatsappHref } from "@/lib/site";
import Faq from "@/components/fx/Faq";
import { industries } from "@/lib/industries";
import MinuteStory from "@/components/v2/MinuteStory";
import { ArrowButton, HeroV2 } from "@/components/v2/parts";
import { CheckListV2, PhotoCards, SectionV2, SplitV2, StatsV2, StepsV2 } from "@/components/v2/kit";
import "@/app/zen.css";
import "@/app/v2-pages-c.css";

const description =
  "Minute One replies to new enquiries on WhatsApp within a minute, answers routine questions, qualifies leads and books the next step for growing teams.";

export const metadata: Metadata = {
  title: "Minute One: WhatsApp lead response for real estate and clinics",
  description,
  openGraph: { ...baseOpenGraph, title: "Minute One: WhatsApp lead response for real estate and clinics", description },
};

const features = [
  { h: "Aims to reply within a minute", p: "Leads from ads, landing pages and messaging channels get an answer while they're still engaged. We measure reply time and report it every week." },
  { h: "Answers from your approved information", p: "Pricing, availability, treatment details, course information and service FAQs come from the documents you approve. If it isn't there, it says it will check and hands off." },
  { h: "Books the next useful step", p: "A site visit, consultation, counselling call, product demo or discovery call can be booked directly in the conversation, with reminders to reduce no-shows." },
  { h: "Hands hot leads to your team", p: "Your team gets an alert with the conversation, qualification details and a clear response deadline, so the right person can take over quickly." },
  { h: "Works with your existing CRM", p: "No switching tools. Every conversation and booking is logged where your team already works." },
  { h: "Configured for your sales process", p: "The questions, tone, routing and booking action change around your business, whether you sell properties, healthcare, education, software or services." },
];

const promises = [
  { n: "1", u: "minute", p: "target reply time, measured and reported every week" },
  { n: "24/7", u: "", p: "answers from your approved information, nights and weekends included" },
  { n: "60", u: "days", p: "founding pilot, after a free lead-response audit" },
  { n: "0", u: "setup fee", p: "and no monthly fee during the pilot" },
];
const flow = [
  { h: "Enquiry arrives", p: "From an ad, portal, landing page or WhatsApp, at any hour." },
  { h: "Minute One answers", p: "Within a minute, from the information you approved." },
  { h: "Qualifies the lead", p: "One useful question at a time: need, budget, timing." },
  { h: "Books the next step", p: "Visit, consultation, demo or call, and alerts your team." },
];

const faqs = [
  { q: "Will it annoy prospects like other bots?", a: "It asks one useful question at a time, answers from your approved information and hands over to a person the moment a prospect asks for one." },
  { q: "What if it gives the wrong answer?", a: "It can only answer from information you approve. Anything missing, uncertain or sensitive goes to your team instead of being guessed." },
  { q: "How do we know it's working?", a: "We agree on the next-step metric before starting, such as consultations, counselling calls, demos, site visits or discovery calls, and report against that baseline every week." },
  { q: "How long does setup take?", a: "Setup covers your approved information, qualification questions, routing and calendar or CRM connection. Timing depends on your accounts and the WhatsApp Business API approval process." },
  { q: "What happens after the 60 days?", a: "You get a report against the baseline we measured in the audit. The fee that applies if qualified next steps went up is agreed in writing before the pilot starts, so nothing is left to decide on day 61. If they did not go up, you owe nothing." },
];

export default function MinuteOne() {
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Minute One",
    applicationCategory: "BusinessApplication",
    description: "A WhatsApp lead-response agent for real estate developers, premium clinics, education and edtech companies, startups and service businesses.",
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
  return <CtaBand title="See what your leads are waiting for." text="Send us last month's lead export. We'll show you your real first-response time and how many prospects went cold, free." topic="minute-one" />;
}

/** The animated WhatsApp conversation shown beside what Minute One does. */
function WhatsAppPhone() {
  return (
    <div className="phone" aria-label="Example conversation with Minute One">
      <div className="phone__status" aria-hidden="true">
        <span>11:15</span>
        <span className="status__icons"><i className="status__alarm" /><i className="status__signal" /><i className="status__wifi" /><b>85%</b></span>
      </div>
      <div className="phone__bar">
        <span className="phone__back" aria-hidden="true">‹</span>
        <div className="phone__av">M1</div>
        <div className="phone__identity"><strong>Logic &amp; Loop</strong><small>online</small></div>
        <div className="phone__tools" aria-hidden="true"><span className="phone__call" /><span className="phone__clip" /><span className="phone__menu"><i /><i /><i /></span></div>
      </div>
      <div className="chat">
        <div className="chat__date">TODAY</div>
        <div className="msg msg--in" style={{ "--d": 0 } as React.CSSProperties}>Hi! 👋<span className="msg__meta">5:09 pm</span></div>
        <div className="msg msg--in" style={{ "--d": 1 } as React.CSSProperties}>I saw your message and need some help.<span className="msg__meta">5:09 pm</span></div>
        <div className="msg msg--in" style={{ "--d": 2 } as React.CSSProperties}>Can someone answer a few questions?<span className="msg__meta">5:10 pm</span></div>
        <div className="msg msg--out" style={{ "--d": 3 } as React.CSSProperties}>Of course! What are you looking for today?<span className="msg__meta">5:10 pm <b className="msg__ticks">✓✓</b></span></div>
        <div className="msg msg--in" style={{ "--d": 4 } as React.CSSProperties}>I would like to book a consultation.<span className="msg__meta">5:15 pm</span></div>
        <div className="msg msg--out" style={{ "--d": 5 } as React.CSSProperties}>Happy to help. Thursday at 4 pm or Friday at 11 am?<span className="msg__meta">5:15 pm <b className="msg__ticks">✓✓</b></span></div>
        <div className="msg msg--in" style={{ "--d": 6 } as React.CSSProperties}>Thursday works.<span className="msg__meta">5:16 pm</span></div>
        <div className="msg msg--out" style={{ "--d": 7 } as React.CSSProperties}>Great, I have reserved that slot for you.<span className="msg__meta">5:16 pm <b className="msg__ticks">✓✓</b></span></div>
        <div className="msg msg--in" style={{ "--d": 8 } as React.CSSProperties}>Thank you!<span className="msg__meta">5:17 pm</span></div>
        <div className="msg msg--sys" style={{ "--d": 9 } as React.CSSProperties}>Consultation booked · Team alerted</div>
      </div>
      <div className="phone__composer" aria-hidden="true"><span className="composer__smile">☺</span><span className="composer__placeholder">Type a message</span><span className="composer__clip" /><span className="composer__camera" /><span className="composer__mic">●</span></div>
      <div className="phone__nav" aria-hidden="true"><span className="nav__back" /><span className="nav__home" /><span className="nav__recent" /></div>
    </div>
  );
}

const pilotSteps = [
  { h: "Free lead-response audit", p: "We measure your real first-response time and agree the conversion that matters: visits, consultations, calls or demos." },
  { h: "60-day pilot", p: "Minute One runs on your WhatsApp with no setup fee and no monthly fee." },
  { h: "Day-60 report", p: "Results against the baseline. If qualified next steps did not go up, you owe nothing." },
];

const pilotIncludes = [
  "Replies on WhatsApp within a minute",
  "Answers from your approved information",
  "Qualifies leads and books the next step",
  "Hot leads handed to your team with context",
  "Logged in your existing CRM",
];

/* New header and body, the industries-style redesign. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Products" }, { label: "Minute One" }]}
      kicker="Minute One: WhatsApp lead response"
      title="New enquiries answered within a minute."
      intro="Leads go cold while they wait for a reply. Minute One answers on WhatsApp within a minute, handles routine questions, qualifies the lead and books the next step: a site visit, consultation, counselling call, product demo or discovery call."
      cta="Get a free lead-response audit"
      ctaHref="/contact?topic=minute-one"
      secondary={{ href: whatsappHref("Hi, I'd like to see a Minute One demo."), label: "See a live demo on WhatsApp", external: true }}
      image={{ cover: "minute-one" }}
      stats={[]}
      footnote={<p className="v2x-fine">A free audit and a 60-day pilot. You pay only if qualified next steps go up.</p>}
    />
  );
}

function NewBody() {
  return (
    <>
      <NewPromises />

      <MinuteStory />

      <SectionV2 id="m1-flow" tone="sage" kicker="How it works" title="From first message to a booked next step." intro="Everything between a lead arriving and the next useful conversation with your team.">
        <StepsV2 steps={flow} />
      </SectionV2>

      <NewDoes />
      <NewFor />
      <NewPilot />
      <NewFaq />

      <Closing />
    </>
  );
}

function NewPromises() {
  return (
    <SectionV2 tone="mist" tight kicker="What you can hold us to" align="left">
      <StatsV2 items={promises.map((x) => ({ n: x.u ? `${x.n} ${x.u}` : x.n, p: x.p }))} />
    </SectionV2>
  );
}

/** What Minute One does: the checklist beside the animated WhatsApp chat. */
function NewDoes() {
  return (
    <SectionV2 id="m1-does">
      <SplitV2
        kicker="What Minute One does"
        title="Fast, accurate and on your terms."
        media={
          <div className="v2x-phone">
            <WhatsAppPhone />
            <small className="v2x-cap">Sample conversation; the questions and next step adapt to your business.</small>
          </div>
        }
      >
        <CheckListV2 items={features.map((f) => <span key={f.h}><b>{f.h}.</b> {f.p}</span>)} />
      </SplitV2>
    </SectionV2>
  );
}

function NewFor() {
  return (
    <SectionV2 id="m1-for" tone="mist" kicker="Built for" title="Teams where every enquiry is worth a lot." action={{ href: "/industries", label: "All industries" }}>
      <PhotoCards items={industries.map((i) => ({ href: `/industries/${i.slug}`, title: i.name, text: i.short, photo: i.photo }))} />
    </SectionV2>
  );
}

function NewPilot() {
  return (
    <SectionV2 id="m1-pilot" tone="night" kicker="Founding pilot" title="60 days, and you pay only if qualified next steps go up." align="left">
      <StepsV2 steps={pilotSteps} />
      <div className="v2x-offer">
        <div>
          <span className="v2x-offer__tag">Founding pilots open</span>
          <h3 className="v2-serif">Minute One pilot</h3>
          <p className="v2x-offer__for">For teams that depend on fast lead response.</p>
          <p className="v2x-offer__price v2-serif">Pay on results<small>No setup fee, and no monthly fee for 60 days</small></p>
        </div>
        <div>
          <CheckListV2 items={pilotIncludes} />
          <div className="v2x-offer__go"><ArrowButton href="/contact?topic=minute-one" tone="light">Apply for a pilot slot</ArrowButton></div>
        </div>
      </div>
    </SectionV2>
  );
}

function NewFaq() {
  return (
    <SectionV2 id="m1-faq" tone="mist" kicker="FAQ" title="Questions teams ask." action={{ href: "/faq", label: "View all FAQs" }}>
      <div className="v2-faq"><Faq items={faqs} /></div>
    </SectionV2>
  );
}
