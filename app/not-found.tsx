import type { Metadata } from "next";
import { HeroV2 } from "@/components/v2/parts";
import "@/app/v2-pages-c.css";
import Cta from "@/components/Cta";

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
          <Cta href="/services">Browse services</Cta>
          <Cta href="/" kind="secondary">Go to the home page</Cta>
        </div>
      </HeroV2>
    </div>
  );
}
