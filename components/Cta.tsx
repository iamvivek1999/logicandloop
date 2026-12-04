import Link from "next/link";
import type { ReactNode } from "react";
import type { CtaLook } from "@/lib/cta";

/**
 * The one call-to-action button used across the site. Its look comes from <html data-cta>
 * (set from CTA_LOOK in lib/cta.ts); styles are in app/cta.css.
 *
 * - kind: "primary" for the main action, "secondary" for the one beside it.
 * - dark: set when the button sits on a dark or photo background.
 * - Give `href` for a link (external links open in a new tab); leave it out for a <button>.
 * - look: only for the lab, to show one look regardless of the site setting.
 */
type Props = {
  children: ReactNode;
  href?: string;
  kind?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  dark?: boolean;
  external?: boolean;
  icon?: ReactNode;
  arrow?: boolean;
  analytics?: string;
  className?: string;
  look?: CtaLook;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export const CtaArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Cta({
  children, href, kind = "primary", size = "md", dark = false, external, icon, arrow = true,
  analytics, className, look, type = "button", disabled, onClick,
}: Props) {
  const cls = ["cta", `cta--${kind}`, size !== "md" && `cta--${size}`, dark && "cta--dark", className].filter(Boolean).join(" ");
  const inner = (
    <>
      <span className="cta__label">{icon}{children}</span>
      {arrow && <span className="cta__go" aria-hidden="true"><CtaArrow /></span>}
    </>
  );
  const common = { className: cls, "data-look": look, "data-analytics": analytics };
  if (href === undefined) {
    return <button {...common} type={type} disabled={disabled} onClick={onClick}>{inner}</button>;
  }
  if (external ?? /^https?:/.test(href)) {
    return <a {...common} href={href} target="_blank" rel="noopener" onClick={onClick}>{inner}</a>;
  }
  if (/^(#|mailto:|tel:)/.test(href)) {
    return <a {...common} href={href} onClick={onClick}>{inner}</a>;
  }
  return <Link {...common} href={href} onClick={onClick}>{inner}</Link>;
}
