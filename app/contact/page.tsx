import type { Metadata } from "next";
import { Suspense } from "react";
import ContactWizard, { ContactWizardSkeleton } from "@/components/ContactWizard";
import "@/app/zen.css";
import "@/app/v2-pages-c.css";
import { Calendar, Mail, WhatsApp } from "@/components/Icons";
import { baseOpenGraph, bookingHref, bookingReady, site, whatsappHref } from "@/lib/site";
import { ArrowUR, HeroV2 } from "@/components/v2/parts";
import { SectionV2 } from "@/components/v2/kit";

const description =
  "Tell us what you want to build or fix. Message Logic & Loop by form, WhatsApp or email and get a reply within one working day, with a clear next step.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  openGraph: { ...baseOpenGraph, title: "Contact | Logic & Loop", description },
};

export default function Contact() {
  return <><NewHead /><NewBody /></>;
}

/* New header and body, the industries-style redesign: a text hero, then the form beside what
   happens next and the other ways to reach us. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      title="Tell us what you want to build."
      intro={`We reply ${site.replyPromise}, usually much faster.`}
    />
  );
}

function NewBody() {
  return (
    <SectionV2>
      <div className="v2x-contact">
        <Suspense fallback={<ContactWizardSkeleton />}>
          <ContactWizard />
        </Suspense>
        <aside className="v2x-aside">
          <div className="v2x-box">
            <h2 className="v2-serif">What happens next</h2>
            <ol className="v2x-num">
              <li>We read your brief and reply within one working day.</li>
              <li>We ask only the questions needed to understand the opportunity.</li>
              <li>You get a clear next step, scope and quote before any work starts.</li>
            </ol>
          </div>
          <ul className="v2x-ways">
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener" data-analytics="whatsapp_click">
                <span className="v2x-ways__ico"><WhatsApp /></span>
                <span><strong>WhatsApp</strong><small>Fastest reply</small></span>
                <ArrowUR />
              </a>
            </li>
            <li>
              <a href={bookingHref} data-analytics="booking_click" {...(bookingReady ? { target: "_blank", rel: "noopener" } : {})}>
                <span className="v2x-ways__ico"><Calendar /></span>
                <span><strong>Book a call</strong><small>30 minutes, free</small></span>
                <ArrowUR />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <span className="v2x-ways__ico"><Mail /></span>
                <span><strong>Email</strong><small>{site.email}</small></span>
                <ArrowUR />
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </SectionV2>
  );
}
