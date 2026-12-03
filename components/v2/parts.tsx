/**
 * Building blocks of the inspiration-based redesign: the arrow button, the
 * slim brick-red call-to-action banner, the sage page hero and the industries
 * table and cards. All styles live in app/v2.css under the `v2-` prefix.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import Photo, { Cover, hasCover, type PhotoName } from "@/components/Photo";
import { industries } from "@/lib/industries";
import { serviceBySlug } from "@/lib/services";

export const ArrowUR = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/** The label-plus-mint-square button used across the new design. */
export function ArrowButton({ href, children, tone = "dark", external = false, analytics }: { href: string; children: ReactNode; tone?: "dark" | "light"; external?: boolean; analytics?: string }) {
  const cls = `v2-ab v2-ab--${tone}`;
  const inner = (
    <>
      <span className="v2-ab__label">{children}</span>
      <span className="v2-ab__go"><ArrowUR /></span>
    </>
  );
  if (external || href.startsWith("http")) {
    return <a className={cls} href={href} target="_blank" rel="noopener" data-analytics={analytics}>{inner}</a>;
  }
  return <Link className={cls} href={href} data-analytics={analytics}>{inner}</Link>;
}

/** The slim version: small photo on the left, one line, one button. */
export function CtaSlim({
  title = "Bring the spreadsheet, or just the headache.",
  text = "Some teams arrive with a workflow mapped out. Others only know the week keeps disappearing. Either is enough for a first call.",
  photo = "team-laptops",
}: {
  title?: string;
  text?: string;
  photo?: PhotoName;
}) {
  return (
    <section className="v2-slim" aria-label="Get started">
      <div className="wrap">
        <div className="v2-slim__band">
          <div className="v2-slim__pic"><Photo name={photo} sizes="260px" alt="" /></div>
          <div className="v2-slim__copy">
            <h2 className="v2-serif">{title}</h2>
            <p>{text}</p>
          </div>
          <ArrowButton href="/contact" analytics="contact_click">Start with your workflow</ArrowButton>
        </div>
      </div>
    </section>
  );
}

export const pledges = [
  { n: "1 day", p: "to a reply from a person" },
  { n: "1 week", p: "to a written scope and fixed quote" },
  { n: "100%", p: "of the code in your name" },
];

/** Sage page hero: breadcrumb, serif title, a button, optional stats, image on the right.
 *  Everything but the title is optional, so text-only pages (legal, FAQ) use it too. */
export function HeroV2({
  crumbs,
  kicker,
  title,
  intro,
  cta,
  ctaHref,
  secondary,
  image,
  stats = [],
  footnote,
  children,
}: {
  crumbs?: { href?: string; label: string }[];
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  cta?: string;
  ctaHref?: string;
  /** A quieter second action next to the button. */
  secondary?: { href: string; label: string; external?: boolean };
  image?: { cover?: string; photo?: PhotoName };
  /** No stat row by default; pass `pledges` or your own numbers to show one. */
  stats?: { n: string; p: string }[];
  footnote?: ReactNode;
  /** Anything extra under the intro (a form, a search box). */
  children?: ReactNode;
}) {
  return (
    <header className={`v2-hero${image ? "" : " v2-hero--text"}`}>
      <div className="wrap v2-hero__grid">
        <div>
          {crumbs && crumbs.length > 0 && (
            <ol className="v2-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <li key={c.label} aria-current={i === crumbs.length - 1 ? "page" : undefined}>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
                </li>
              ))}
            </ol>
          )}
          {kicker && <p className="v2-hero__kicker">{kicker}</p>}
          <h1 className="v2-serif v2-hero__h">{title}</h1>
          {intro && <p className="v2-hero__p">{intro}</p>}
          {(cta || secondary) && (
            <div className="v2-hero__actions">
              {cta && ctaHref && <ArrowButton href={ctaHref} analytics="contact_click">{cta}</ArrowButton>}
              {secondary && (
                <a className="v2-hero__alt" href={secondary.href} {...(secondary.external ? { target: "_blank", rel: "noopener" } : {})}>{secondary.label}</a>
              )}
            </div>
          )}
          {children}
          {stats.length > 0 && (
            <dl className="v2-hero__stats">
              {stats.map((s) => (
                <div key={s.p}><dt>{s.n}</dt><dd>{s.p}</dd></div>
              ))}
            </dl>
          )}
        </div>
        {image && (
          <div className="v2-hero__art">
            {image.cover && hasCover(image.cover)
              ? <Cover id={image.cover} priority sizes="(max-width: 860px) 100vw, 46vw" />
              : <Photo name={image.photo ?? "team-meeting"} priority sizes="(max-width: 860px) 100vw, 46vw" />}
          </div>
        )}
      </div>
      {footnote && <div className="wrap v2-hero__foot">{footnote}</div>}
    </header>
  );
}

const icons: Record<string, ReactNode> = {
  "real-estate": <path d="M3 21V9l9-6 9 6v12M9 21v-6h6v6" />,
  clinics: <path d="M12 3v18M3 12h18M7 7h10v10H7z" />,
  education: <path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5" />,
  startups: <path d="M5 19c2-6 5-11 14-14-3 9-8 12-14 14zM9 15l-3-3M14 10a1 1 0 1 0 0-.01" />,
};

/** "Capabilities across industries": one row per industry, with the work we usually do there. */
export function IndustryTable({ title = "What we build, industry by industry." }: { title?: string }) {
  return (
    <section className="v2-sec" aria-labelledby="v2-ind-h">
      <div className="wrap">
        <h2 id="v2-ind-h" className="v2-serif v2-sec__h">{title}</h2>
        <div className="v2-itable">
          {industries.map((ind) => {
            const tags = ind.services.map(serviceBySlug).filter((s) => s !== undefined);
            return (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="v2-itable__row">
                <span className="v2-itable__name">
                  <span className="v2-itable__ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[ind.slug]}</svg>
                  </span>
                  <span className="v2-serif">{ind.name}</span>
                </span>
                <span className="v2-itable__tags">
                  {ind.wins.slice(0, 3).map((w) => <span key={w}>{w}</span>)}
                </span>
                <span className="v2-itable__svc">
                  {tags.slice(0, 3).map((s) => <span key={s.slug}>{s.name}</span>)}
                </span>
                <span className="v2-itable__go" aria-hidden="true"><ArrowUR /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** A row of dark photo cards, one per industry, each with a "View more" button. */
export function IndustryCards() {
  return (
    <section className="v2-sec v2-sec--tight" aria-label="Industries">
      <div className="wrap">
        <div className="v2-icards">
          {industries.map((ind, n) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="v2-icard">
              <Photo name={ind.photo} sizes="(max-width: 760px) 100vw, 25vw" alt="" priority={n < 2} />
              <span className="v2-icard__body">
                <b>{ind.name}</b>
                <small>{ind.short}</small>
                <span className="v2-icard__btn">View more</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
