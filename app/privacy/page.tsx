import type { Metadata } from "next";
import { HeroV2 } from "@/components/v2/parts";
import { ProseV2, SectionV2 } from "@/components/v2/kit";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Logic & Loop handles contact enquiries, analytics and website data.",
};

export default function Privacy() {
  return <><NewHead /><NewBody /></>;
}

/* New header and body, the industries-style redesign: a text hero, then the policy in the new type. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Privacy policy" }]}
      title="Privacy policy."
      intro="Last updated November 14, 2026."
      stats={[]}
    />
  );
}

function NewBody() {
  return (
    <SectionV2 align="left">
      <ProseV2>
        <h2>What we collect</h2>
        <p>When you contact us, we collect the details you submit: your name, email address, optional phone number, company, budget and project message.</p>
        <h2>Why we use it</h2>
        <p>We use enquiry details only to reply to you, understand your project and provide a quote. We do not sell your data or use it for unrelated marketing.</p>
        <h2>Contact delivery</h2>
        <p>Enquiries are sent through Resend to {site.email}. Resend may retain delivery and event logs under its own privacy policy. We do not store enquiries in this website&apos;s database.</p>
        <h2>Hosting and spam protection</h2>
        <p>The website is hosted on Vercel. To limit spam, the contact form counts enquiries per IP address for ten minutes.</p>
        <h2>Analytics</h2>
        <p>If you accept optional analytics, Google Analytics may set cookies and collect page and interaction data. You can reject or change this choice using Cookie settings in the footer.</p>
        <h2>Your choices</h2>
        <p>You can ask us to correct or delete an enquiry by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <h2>Changes</h2>
        <p>We may update this policy when the website or its providers change. The date above shows when it was last reviewed.</p>
      </ProseV2>
    </SectionV2>
  );
}
