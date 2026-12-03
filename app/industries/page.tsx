import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { baseOpenGraph } from "@/lib/site";
import { HeroV2, IndustryCards, IndustryTable } from "@/components/v2/parts";

const description = "How Logic & Loop helps real estate developers, premium clinics, education companies and startups answer every enquiry and automate the routine work behind it.";

export const metadata: Metadata = {
  title: "Industries",
  description,
  openGraph: { ...baseOpenGraph, title: "Industries | Logic & Loop", description },
};

function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Industries" }]}
      title="Built for businesses where every lead counts."
      intro="We work mostly with teams whose enquiries are worth a lot. Here is what we automate and build for each, from the first message to the work that follows it."
      cta="Tell us about your business"
      ctaHref="/contact"
      image={{ photo: "team-meeting" }}
    />
  );
}

function NewBody() {
  return (
    <>
      <IndustryCards />
      <IndustryTable title="Capabilities across industries." />
    </>
  );
}

export default function Industries() {
  return (
    <>
      <NewHead />
      <NewBody />
      <CtaBand />
    </>
  );
}
