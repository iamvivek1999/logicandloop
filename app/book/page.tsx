import type { Metadata } from "next";
import Link from "next/link";
import BookCall from "@/components/BookCall";
import { baseOpenGraph, site, whatsappHref } from "@/lib/site";
import "@/app/zen.css";
import "@/app/v2-pages-c.css";
import { HeroV2 } from "@/components/v2/parts";
import { SectionV2 } from "@/components/v2/kit";

const description = "Book a free 30-minute call with Logic & Loop: whether we're the right team, what it would take and roughly what it would cost.";

export const metadata: Metadata = {
  title: "Book a call",
  description,
  openGraph: { ...baseOpenGraph, title: "Book a call | Logic & Loop", description },
};

export default function Book() {
  return <><NewHead /><NewBody /></>;
}

/* New header and body, the industries-style redesign: a text hero, then the booking widget beside
   what the call covers. */
function NewHead() {
  return (
    <HeroV2
      crumbs={[{ href: "/", label: "Home" }, { label: "Book a call" }]}
      title="Book a 30-minute call."
      intro={<>Free, and with the people who would build it. You&rsquo;ll leave knowing whether we&rsquo;re the right team, what it would take and roughly what it would cost.</>}
    />
  );
}

function NewBody() {
  return (
    <SectionV2>
      <div className="v2x-contact">
        <BookCall />
        <aside className="v2x-aside">
          <div className="v2x-box">
            <h2 className="v2-serif">What we&rsquo;ll cover</h2>
            <ol className="v2x-num">
              <li>What you want to build or fix, and the number that matters.</li>
              <li>What we&rsquo;d do first, and what we&rsquo;d skip.</li>
              <li>Timeline, the way we&rsquo;d work together and a rough cost.</li>
            </ol>
          </div>
          <p className="v2x-alt">Rather write it down? <Link href="/contact">Send us a brief</Link> or <a href={whatsappHref("Hi, I'd like to book a 30-minute call.")} target="_blank" rel="noopener">message us on WhatsApp</a>. You can also email {site.email}.</p>
        </aside>
      </div>
    </SectionV2>
  );
}
