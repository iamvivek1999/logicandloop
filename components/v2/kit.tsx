/**
 * The industries-page design as reusable sections, so every page can be built
 * the same way: SectionV2 (serif heading, white / sage / mist / night band),
 * RowTable (icon, serif name, blue tags, chips, arrow), PhotoCards (dark photo
 * cards with "View more"), StepsV2, StatsV2, SplitV2, CheckListV2 and ProseV2.
 * Styles: app/v2.css, "Kit". Use with HeroV2 and CtaSlim from ./parts, and Cta from components/Cta.tsx.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import Photo, { Cover, hasCover, type PhotoName } from "@/components/Photo";
import { ArrowUR } from "./parts";

/* ---------- Section ---------- */

export function SectionV2({
  id,
  kicker,
  title,
  intro,
  tone = "white",
  align = "center",
  tight = false,
  action,
  children,
}: {
  id?: string;
  kicker?: string;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: "white" | "sage" | "mist" | "night";
  align?: "center" | "left";
  tight?: boolean;
  /** A link shown with the heading, e.g. "All services". */
  action?: { href: string; label: string };
  children?: ReactNode;
}) {
  const hid = id ? `${id}-h` : undefined;
  return (
    <section id={id} className={`v2-s v2-s--${tone}${tight ? " v2-s--tight" : ""}`} aria-labelledby={title ? hid : undefined}>
      <div className="wrap">
        {(kicker || title || intro || action) && (
          <div className={`v2-s__head v2-s__head--${align}`}>
            {kicker && <p className="v2-s__kicker">{kicker}</p>}
            {title && <h2 id={hid} className="v2-serif v2-s__h">{title}</h2>}
            {intro && <p className="v2-s__intro">{intro}</p>}
            {action && <Link href={action.href} className="v2-s__action">{action.label} <ArrowUR /></Link>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------- Icons for rows and cards (24px line icons) ---------- */

const ICONS = {
  build: <path d="M8 6 2 12l6 6M16 6l6 6-6 6M13 4l-2 16" />,
  ai: <path d="M12 3a4 4 0 0 0-4 4v1a4 4 0 0 0-2 7 4 4 0 0 0 6 4 4 4 0 0 0 6-4 4 4 0 0 0-2-7V7a4 4 0 0 0-4-4zM12 3v18" />,
  automate: <path d="M4 7h11M4 7l3-3M4 7l3 3M20 17H9M20 17l-3-3M20 17l-3 3" />,
  advise: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" />,
  hiring: <path d="M16 20v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 8v6M16 11h6" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  doc: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />,
  shield: <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z" />,
  rocket: <path d="M5 19c2-6 5-11 14-14-3 9-8 12-14 14zM9 15l-3-3" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />,
  money: <path d="M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />,
  people: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 0 0 0-6M21 20v-1a6 6 0 0 0-3-5" />,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  home: <path d="M3 21V9l9-6 9 6v12M9 21v-6h6v6" />,
  clinic: <path d="M12 3v18M3 12h18M7 7h10v10H7z" />,
  education: <path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5" />,
  globe: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />,
  phone: <path d="M8 2h8v20H8zM11 18h2" />,
  mail: <path d="M3 5h18v14H3zM3 6l9 7 9-7" />,
  calendar: <path d="M4 6h16v15H4zM4 10h16M8 3v4M16 3v4" />,
  spark: <path d="M12 3c.6 4.6 2.4 7.2 8 8-5.6.8-7.4 3.4-8 8-.6-4.6-2.4-7.2-8-8 5.6-.8 7.4-3.4 8-8z" />,
} as const;
export type IconName = keyof typeof ICONS;

export function IconV2({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/* ---------- Row table (the "Capabilities across industries" table) ---------- */

export type Row = {
  href?: string;
  icon?: IconName;
  name: ReactNode;
  /** Blue tags joined with ✦, the middle column. */
  tags?: string[];
  /** Outlined chips, the right column. */
  chips?: string[];
  /** Plain text instead of tags, for a description. */
  text?: ReactNode;
};

export function RowTable({ rows }: { rows: Row[] }) {
  return (
    <div className="v2-itable">
      {rows.map((r, i) => {
        const inner = (
          <>
            <span className="v2-itable__name">
              {r.icon && <span className="v2-itable__ico"><IconV2 name={r.icon} /></span>}
              <span className="v2-serif">{r.name}</span>
            </span>
            {r.text ? (
              <span className="v2-itable__text">{r.text}</span>
            ) : (
              <span className="v2-itable__tags">{(r.tags ?? []).map((t) => <span key={t}>{t}</span>)}</span>
            )}
            <span className="v2-itable__svc">{(r.chips ?? []).map((c) => <span key={c}>{c}</span>)}</span>
            <span className="v2-itable__go" aria-hidden="true">{r.href ? <ArrowUR /> : null}</span>
          </>
        );
        return r.href ? (
          <Link key={i} href={r.href} className="v2-itable__row">{inner}</Link>
        ) : (
          <div key={i} className="v2-itable__row v2-itable__row--static">{inner}</div>
        );
      })}
    </div>
  );
}

/* ---------- Dark photo cards ---------- */

export type Card = { href: string; title: string; text?: string; photo?: PhotoName; cover?: string; icon?: IconName; cta?: string };

export function PhotoCards({ items, cols = 4 }: { items: Card[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`v2-icards v2-icards--${cols}`}>
      {items.map((c, n) => (
        <Link key={c.href + c.title} href={c.href} className="v2-icard">
          {c.cover && hasCover(c.cover) ? (
            <Cover id={c.cover} sizes={`(max-width: 760px) 100vw, ${Math.round(100 / cols)}vw`} priority={n < 2} />
          ) : c.photo ? (
            <Photo name={c.photo} sizes={`(max-width: 760px) 100vw, ${Math.round(100 / cols)}vw`} alt="" priority={n < 2} />
          ) : (
            <span className="v2-icard__ico">{c.icon && <IconV2 name={c.icon} size={30} />}</span>
          )}
          <span className="v2-icard__body">
            <b>{c.title}</b>
            {c.text && <small>{c.text}</small>}
            <span className="v2-icard__btn">{c.cta ?? "View more"}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- Steps, stats, split, checklist, prose ---------- */

export function StepsV2({ steps }: { steps: { when?: string; h: string; p: string }[] }) {
  return (
    <ol className="v2-steps">
      {steps.map((s, i) => (
        <li key={s.h}>
          <span className="v2-steps__n">{String(i + 1).padStart(2, "0")}</span>
          {s.when && <span className="v2-steps__when">{s.when}</span>}
          <h3 className="v2-serif">{s.h}</h3>
          <p>{s.p}</p>
        </li>
      ))}
    </ol>
  );
}

export function StatsV2({ items }: { items: { n: string; p: string }[] }) {
  return (
    <dl className="v2-stats">
      {items.map((s) => (
        <div key={s.p}><dt className="v2-serif">{s.n}</dt><dd>{s.p}</dd></div>
      ))}
    </dl>
  );
}

/** Text on one side, an image or any visual on the other. */
export function SplitV2({ kicker, title, children, media, flip = false }: { kicker?: string; title: ReactNode; children: ReactNode; media: ReactNode; flip?: boolean }) {
  return (
    <div className={`v2-split${flip ? " v2-split--flip" : ""}`}>
      <div className="v2-split__copy">
        {kicker && <p className="v2-s__kicker">{kicker}</p>}
        <h3 className="v2-serif v2-split__h">{title}</h3>
        <div className="v2-split__body">{children}</div>
      </div>
      <div className="v2-split__media">{media}</div>
    </div>
  );
}

export function CheckListV2({ items }: { items: ReactNode[] }) {
  return (
    <ul className="v2-checks">
      {items.map((t, i) => <li key={i}><IconV2 name="check" />{<span>{t}</span>}</li>)}
    </ul>
  );
}

/** Long-form text (legal pages, FAQ answers) in the new type. */
export function ProseV2({ children }: { children: ReactNode }) {
  return <div className="v2-prose">{children}</div>;
}
