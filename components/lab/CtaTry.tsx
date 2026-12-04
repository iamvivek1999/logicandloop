"use client";

import { useEffect, useState } from "react";
import { CTA_LOOK, CTA_LOOKS, CTA_TRY_KEY, type CtaLook } from "@/lib/cta";

/**
 * Development only. With `look`: a button that tries that look on every page.
 * Without: shows which look is being tried, with a button to go back to the live one.
 */
export default function CtaTry({ look }: { look?: CtaLook }) {
  const [trying, setTrying] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => { try { setTrying(localStorage.getItem(CTA_TRY_KEY)); } catch {} };
    sync();
    addEventListener("cta-try", sync);
    return () => removeEventListener("cta-try", sync);
  }, []);
  const set = (v: string | null) => {
    try { if (v) localStorage.setItem(CTA_TRY_KEY, v); else localStorage.removeItem(CTA_TRY_KEY); } catch {}
    document.documentElement.dataset.cta = v ?? CTA_LOOK;
    dispatchEvent(new Event("cta-try"));
  };

  if (look) {
    const on = (trying ?? CTA_LOOK) === look;
    return (
      <button type="button" className="lab-cta__try" aria-pressed={on} onClick={() => set(look === CTA_LOOK ? null : look)}>
        {on ? "On every page now" : "Try on every page"}
      </button>
    );
  }
  if (!trying || trying === CTA_LOOK) return null;
  return (
    <p className="lab-cta__trying">
      Trying <strong>{CTA_LOOKS.find((l) => l.id === trying)?.label ?? trying}</strong> on every page.{" "}
      <button type="button" className="lab-cta__try" onClick={() => set(null)}>Back to the live look</button>
    </p>
  );
}
