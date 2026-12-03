import type { Metadata } from "next";
import Link from "next/link";
import { ArrowButton, HeroV2 } from "@/components/v2/parts";
import "@/app/v2-pages-c.css";

// A missing page answers with a real 404 status, stays out of search results
// and points nowhere as canonical.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

// The whole page is its header: the hero and its buttons.
export default function NotFound() {
  return <NewHead />;
}

/** The sage hero on its own. The buttons are passed as children
 *  so they don't carry the hero's contact-click analytics. */
function NewHead() {
  return (
    <div className="v2x-nf">
      <HeroV2
        kicker="Error 404"
        title="This page isn't in the loop."
        intro="The link may be old or mistyped. Try the services list, or tell us what you were looking for."
        stats={[]}
      >
        <div className="v2-hero__actions">
          <ArrowButton href="/services">Browse services</ArrowButton>
          <Link className="v2-hero__alt" href="/">Go to the home page</Link>
        </div>
      </HeroV2>
    </div>
  );
}
