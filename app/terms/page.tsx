import type { Metadata } from "next";
import Link from "next/link";
import { HeroV2 } from "@/components/v2/parts";
import { ProseV2, SectionV2 } from "@/components/v2/kit";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Logic & Loop website.",
};

export default function Terms() {
  return <><NewHead /><NewBody /></>;
}

/* New header and body, the industries-style redesign: a text hero, then the policy in the new type. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Terms" }]}
      title="Terms."
      intro="Last updated October 22, 2026."
      stats={[]}
    />
  );
}

function NewBody() {
  return (
    <SectionV2 align="left">
      <ProseV2>
        <h2>Website use</h2>
        <p>This website provides general information about Logic &amp; Loop and its services. It is not a contract, quote or guarantee of a particular result.</p>
        <h2>Project work</h2>
        <p>Any project scope, price, timeline, ownership and support terms are agreed in a separate written proposal or agreement before work begins.</p>
        <h2>Accuracy</h2>
        <p>We aim to keep the information current, but product availability, examples and timelines may change. Please confirm details with us before relying on them.</p>
        <h2>External links</h2>
        <p>Links to WhatsApp, booking services and other providers are subject to those providers&apos; own terms and privacy policies.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent through the <Link href="/contact">contact page</Link>.</p>
      </ProseV2>
    </SectionV2>
  );
}
