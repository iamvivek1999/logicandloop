import Link from "next/link";
import { Logo } from "@/components/Icons";
import { ConsentLink } from "@/components/Consent";
import { groups, servicesIn } from "@/lib/services";
import { industries } from "@/lib/industries";
import { site, whatsappHref } from "@/lib/site";
import TicTacToe from "./TicTacToe";
import FooterForm from "./FooterForm";
import { ArrowButton } from "./parts";
import "./footer-game.css";

// Parked: the tic-tac-toe footer is not used on the site. To bring it back,
// render <FooterV2 /> from components/Footer.tsx.

/** New footer: a closing line, the two-field enquiry, link lists and the wooden tic-tac-toe board. */
export default function FooterV2() {
  const year = new Date().getFullYear();
  const svcGroups = groups.filter((g) => g.id !== "hiring");
  return (
    <footer className="footer v2-foot">
      <div className="wrap">
        <div className="v2-foot__top">
          <h2 className="v2-serif">Something not working the way it should? We can fix that.</h2>
          <ArrowButton href="/contact" tone="light" analytics="contact_click">Tell us what&rsquo;s broken</ArrowButton>
        </div>

        <div className="v2-foot__grid">
          <div className="v2-foot__left">
            <p className="v2-foot__ask">Have a problem worth solving?<br />Let&rsquo;s work it out together.</p>
            <FooterForm />

            <div className="v2-foot__lists">
              <div>
                <h3>Services</h3>
                <ul>
                  {svcGroups.map((g) => (
                    <li key={g.id}><Link href={`/services/${servicesIn(g.id)[0].slug}`}>{g.name} <span aria-hidden="true">↗</span></Link></li>
                  ))}
                  <li><Link href="/services">All services <span aria-hidden="true">↗</span></Link></li>
                </ul>
              </div>
              <div>
                <h3>Industries</h3>
                <ul>
                  {industries.map((i) => <li key={i.slug}><Link href={`/industries/${i.slug}`}>{i.name}</Link></li>)}
                </ul>
              </div>
              <div>
                <h3>Products</h3>
                <ul>
                  <li><Link href="/products/minute-one">Minute One</Link></li>
                  <li><Link href="/products/loop-os">Loop OS</Link></li>
                </ul>
                <h3 className="v2-foot__h-gap">Company</h3>
                <ul>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/pricing">Pricing</Link></li>
                  <li><Link href="/careers">Careers</Link></li>
                  <li><Link href="/faq">FAQ</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="v2-foot__right">
            <Link href="/" className="v2-foot__brand" aria-label="Logic & Loop home">
              <Logo reversed />
              Logic &amp; Loop
            </Link>
            <TicTacToe />
            <p className="v2-foot__contact">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={whatsappHref()} target="_blank" rel="noopener" data-analytics="whatsapp_click">WhatsApp</a>
            </p>
          </div>
        </div>

        <div className="v2-foot__base">
          <span>© {year} Logic &amp; Loop. Co-founded by <a href="https://vivekbhange.tech" rel="author">Vivek Bhange</a>.</span>
          <span className="v2-foot__end">
            <Link href="/privacy">Privacy policy</Link>
            <span aria-hidden="true">•</span>
            <Link href="/terms">Terms</Link>
            <span aria-hidden="true">•</span>
            <ConsentLink />
            <a href="#main">Back to top ↑</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
