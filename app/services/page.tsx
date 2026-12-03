import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import type { PhotoName } from "@/components/Photo";
import CtaBand from "@/components/CtaBand";
import { HeroV2 } from "@/components/v2/parts";
import { PhotoCards, RowTable, SectionV2, type IconName } from "@/components/v2/kit";
import { groups, servicesIn, type GroupId } from "@/lib/services";

const description =
  "Web apps, mobile apps, websites, APIs, ERP, AI agents, RAG, dashboards, automation, WhatsApp and payments, cloud, design, audits, training and support.";

export const metadata: Metadata = {
  title: "Services",
  description,
  openGraph: { ...baseOpenGraph, title: "Services | Logic & Loop", description },
};

export default function ServicesPage() {
  return (
    <>
      <NewHead />
      <NewBody />
      <CtaBand title="Not sure which service you need?" text="Describe the problem instead. We'll tell you what we'd build, what we wouldn't, and what it would take." topic="not-sure" />
    </>
  );
}

const groupLook: Record<GroupId, { photo: PhotoName; icon: IconName }> = {
  build: { photo: "team-laptops", icon: "build" },
  ai: { photo: "analytics-dashboard", icon: "ai" },
  automate: { photo: "workflow-automation", icon: "automate" },
  advise: { photo: "team-whiteboard", icon: "advise" },
  hiring: { photo: "exam-hall", icon: "hiring" },
};

/* New header and body: one card per practice, then every service in a table per practice. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Services" }]}
      title="20+ services, one accountable team."
      intro="Hire us for a single piece or the full product. Each service has its own page with what you get, the stack we use and typical timelines."
      cta="Tell us your business problem"
      ctaHref="/contact?topic=not-sure"
      secondary={{ href: "/services/ai-agents-chatbots", label: "Most clients start with AI agents" }}
      image={{ photo: "team-whiteboard" }}
    />
  );
}

function PracticeCards() {
  const practices = groups.filter((g) => g.id !== "hiring");
  return (
    <SectionV2 tight>
      <PhotoCards
        items={practices.map((g) => ({
          href: `#${g.id}`,
          title: g.name,
          text: g.blurb,
          photo: groupLook[g.id].photo,
          cta: `${servicesIn(g.id).length} services`,
        }))}
      />
    </SectionV2>
  );
}

function NewBody() {
  return (
    <>
      <PracticeCards />
      {groups.map((g, n) => (
        <SectionV2 key={g.id} id={g.id} tone={n % 2 ? "mist" : "white"} kicker={g.id === "hiring" ? "Talent assessment" : "Practice"} title={g.name} intro={g.blurb} align="left">
          <RowTable
            rows={servicesIn(g.id).map((s) => ({
              href: `/services/${s.slug}`,
              icon: groupLook[g.id].icon,
              name: s.name,
              text: s.short,
              chips: [s.timeline],
            }))}
          />
        </SectionV2>
      ))}
    </>
  );
}
