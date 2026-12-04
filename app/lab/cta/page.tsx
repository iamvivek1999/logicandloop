import Cta from "@/components/Cta";
import CtaTry from "@/components/lab/CtaTry";
import { WhatsApp } from "@/components/Icons";
import { CTA_LOOK, CTA_LOOKS } from "@/lib/cta";

/** Every call-to-action look side by side, on light and on dark, at every size. */
export default function CtaLab() {
  return (
    <section className="lab-cta wrap">
      <header className="lab-cta__head">
        <p className="lab-cta__kicker">Design lab · Buttons</p>
        <h1 className="v2-serif">One call-to-action button for the whole site</h1>
        <p>
          Every CTA on the site is the same component, <code>components/Cta.tsx</code>. Pick a look below and press
          &ldquo;Try on every page&rdquo; to see it across the site (only in your browser, only on localhost). To make it
          live, set <code>CTA_LOOK</code> in <code>lib/cta.ts</code>. Live now: <strong>{CTA_LOOKS.find((l) => l.id === CTA_LOOK)?.label}</strong>.
        </p>
        <CtaTry />
      </header>

      <div className="lab-cta__grid">
        {CTA_LOOKS.map((l) => (
          <article key={l.id} className="lab-cta__card" id={`look-${l.id}`}>
            <div className="lab-cta__meta">
              <h2>{l.label}{l.id === CTA_LOOK && <span className="lab-cta__live">live</span>}</h2>
              <p>{l.note}</p>
              <CtaTry look={l.id} />
            </div>
            <div className="lab-cta__light">
              <div className="lab-cta__row">
                <Cta look={l.id} href="/contact">Start a project</Cta>
                <Cta look={l.id} href="/services" kind="secondary">Browse services</Cta>
              </div>
              <div className="lab-cta__row">
                <Cta look={l.id} href="/contact" size="sm">Let&rsquo;s talk</Cta>
                <Cta look={l.id} size="sm" kind="secondary" icon={<WhatsApp className="ico" />} arrow={false}>WhatsApp us</Cta>
                <Cta look={l.id} size="sm" disabled>Sending…</Cta>
              </div>
            </div>
            <div className="lab-cta__dark">
              <div className="lab-cta__row">
                <Cta look={l.id} href="/contact" size="lg" dark>Book a 30-minute call</Cta>
                <Cta look={l.id} href="/services" kind="secondary" dark>Browse 20+ services</Cta>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
