import type { Metadata } from "next";
import type { ReactNode } from "react";
import CareersExplorer from "@/components/CareersExplorer";
import Photo from "@/components/Photo";
import { openRoles, talentPool } from "@/lib/careers";
import { baseOpenGraph, site } from "@/lib/site";
import { ArrowUR, HeroV2 } from "@/components/v2/parts";
import { SectionV2, SplitV2, StepsV2 } from "@/components/v2/kit";
import "@/app/v2-pages-b.css";

const description =
  "Careers at Logic & Loop: engineering, AI and data, design, delivery, talent assessment, growth and early careers. See the teams we hire for and join the talent pool.";

export const metadata: Metadata = {
  title: "Careers",
  description,
  openGraph: { ...baseOpenGraph, title: "Careers | Logic & Loop", description },
};

const reasons = [
  { h: "Ship real systems, weekly", p: "Your work goes live for businesses that run on it. Clients see it every week on a live link, so you see your impact quickly." },
  { h: "Own outcomes, not tickets", p: "We answer for the number that matters to each client, and so does everyone on the team. You get the context to make real decisions." },
  { h: "Learn across the stack", p: "Web, mobile, AI agents, data, automation and hiring technology, all under one roof, with two products of our own to work on." },
  { h: "Grow as we grow", p: "We're early. The people who join now shape how we work, who we hire next and what we build." },
];

const steps = [
  ["Apply", "Send your CV, LinkedIn or portfolio. A person reads every application."],
  ["A conversation", "A 30-minute call about what you've built and what you want to do next."],
  ["A practical exercise", "A short task close to the real work, discussed together rather than graded in silence."],
  ["Meet the founders", "A final conversation about the role, the team and the road ahead."],
  ["Offer", "A clear written offer with the role, pay and start date."],
] as const;

export default function Careers() {
  const open = openRoles().length;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Careers", item: `${site.url}/careers` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <NewHead open={open} />
      <NewBody open={open} />
    </>
  );
}

/** The arrow button as a plain link, for in-page anchors and the talent-pool email. */
function PlainArrow({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <a className={`v2-ab v2-ab--${tone}`} href={href}>
      <span className="v2-ab__label">{children}</span>
      <span className="v2-ab__go"><ArrowUR /></span>
    </a>
  );
}

/* New header and body, the industries-style redesign. */
function NewHead({ open }: { open: number }) {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Careers" }]}
      title="Build the systems businesses run on."
      intro="Engineers, designers, AI specialists and operators who want their work in production, not in a slide deck."
      image={{ photo: "city-window" }}
      stats={[]}
    >
      <div className="v2-hero__actions">
        {open ? (
          <>
            <PlainArrow href="#roles">{`See ${open} open ${open === 1 ? "role" : "roles"}`}</PlainArrow>
            <a className="v2-hero__alt" href={talentPool()}>Join the talent pool</a>
          </>
        ) : (
          <PlainArrow href={talentPool()}>Join the talent pool</PlainArrow>
        )}
      </div>
    </HeroV2>
  );
}

function NewBody({ open }: { open: number }) {
  return (
    <>
      <NewWhy />

      <NewRoles open={open} />

      <SectionV2 id="hire" tone="night" kicker="How we hire" title="Five steps, no trick questions, and a person on the other side of every one of them.">
        <StepsV2 steps={steps.map(([h, p]) => ({ h, p }))} />
      </SectionV2>

      <NewEarly />
    </>
  );
}

/** The new "Why Logic & Loop": photo mosaic, then the four reasons as numbered steps. */
function NewWhy() {
  return (
    <SectionV2 id="why" kicker="Why Logic & Loop" title="Ambitious work, with the people who answer for it." intro="A technology services company with products of its own, working with businesses that depend on their software every day.">
      <div className="v2x-mosaic">
        <Photo name="young-team-walking" className="v2x-mosaic__a" sizes="(max-width: 860px) 100vw, 60vw" />
        <Photo name="pair-coding" sizes="(max-width: 860px) 100vw, 40vw" />
        <Photo name="team-laptops" sizes="(max-width: 860px) 100vw, 40vw" />
      </div>
      <StepsV2 steps={reasons} />
    </SectionV2>
  );
}

/** The new open-roles band, or the sage "not hiring" band. */
function NewRoles({ open }: { open: number }) {
  return open ? (
    <SectionV2 id="roles" tone="mist" kicker="Open roles" title={`${open} open ${open === 1 ? "role" : "roles"}.`} intro="Open any role to see what the work involves and apply.">
      <CareersExplorer />
    </SectionV2>
  ) : (
    <SectionV2 id="roles" tone="sage" title="We’re not hiring right now." intro="There are no open roles at the moment. We’re always glad to meet good people, though: join the talent pool and we’ll write to you when a role opens that fits.">
      <div className="v2x-none">
        <div className="v2x-actions"><PlainArrow href={talentPool()}>Join the talent pool</PlainArrow></div>
      </div>
    </SectionV2>
  );
}

/** The new "Early careers" split: photo beside the internship copy. */
function NewEarly() {
  return (
    <SectionV2 id="early">
      <SplitV2 kicker="Early careers" title="Start your career on real work." media={<Photo name="friends-campus" sizes="(max-width: 900px) 100vw, 46vw" />}>
        <p>Six-month internships in engineering and design, with a senior mentor, code review on everything you ship, and a clear path to a full-time role.</p>
        <div><PlainArrow href={talentPool()}>Join the talent pool</PlainArrow></div>
      </SplitV2>
    </SectionV2>
  );
}
