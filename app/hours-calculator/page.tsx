import type { Metadata } from "next";
import { HoursCalc } from "@/components/HomeParts";
import CtaBand from "@/components/CtaBand";
import { baseOpenGraph, site } from "@/lib/site";
import { HeroV2 } from "@/components/v2/parts";
import "@/app/v2-pages-c.css";

const description =
  "Estimate how many hours of repetitive work your team could hand off to automation and AI agents: pick a task, describe the effort, see the capacity you get back.";

export const metadata: Metadata = {
  title: "Automation hours calculator",
  description,
  openGraph: { ...baseOpenGraph, title: "Automation hours calculator | Logic & Loop", description },
};

export default function HoursCalculator() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Automation hours calculator", item: `${site.url}/hours-calculator` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <NewHead />
      <NewBody />
      <CtaBand title="Want the real number?" text="A one-week workflow mapping turns this estimate into a measured baseline and a fixed quote." topic="workflow-automation" />
    </>
  );
}

/* New header and body, the industries-style redesign: a text hero, then the calculator on a quiet band. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Hours calculator" }]}
      title="How much repetitive work could your team hand off?"
      intro="Choose a task, describe the effort and see where automation could give your team capacity back. It takes about a minute."
      stats={[]}
    />
  );
}

function NewBody() {
  return (
    <section className="v2-s v2-s--mist" aria-label="Calculator">
      <div className="wrap v2x-calc">
        <HoursCalc />
      </div>
    </section>
  );
}
