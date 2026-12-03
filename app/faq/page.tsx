import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/fx/Faq";
import CtaBand from "@/components/CtaBand";
import { faqs } from "@/lib/faqs";
import { baseOpenGraph, site } from "@/lib/site";
import { HeroV2 } from "@/components/v2/parts";
import { SectionV2 } from "@/components/v2/kit";
import "@/app/v2-pages-c.css";

const description =
  "Answers to what people ask before the first call with Logic & Loop: cost, timelines, ownership of code and accounts, delivery, AI agent safety and Minute One.";

export const metadata: Metadata = {
  title: "FAQ",
  description,
  openGraph: { ...baseOpenGraph, title: "FAQ | Logic & Loop", description },
};

export default function FaqPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "FAQ", item: `${site.url}/faq` },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NewHead />
      <NewBody />
      <CtaBand />
    </>
  );
}

/* New header and body, the industries-style redesign: a text hero, then the answers in the new type. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "FAQ" }]}
      title="Questions people ask before the first call."
      intro={<>Anything else, ask on WhatsApp or the <Link href="/contact">contact form</Link>. A person replies {site.replyPromise}.</>}
      stats={[]}
    />
  );
}

function NewBody() {
  return (
    <SectionV2 id="answers" tone="mist" title="Answers">
      <div className="v2-faq"><Faq items={faqs} /></div>
      <p className="v2x-bridge">Want the detail on cost? <Link href="/pricing">See how we price</Link></p>
    </SectionV2>
  );
}
