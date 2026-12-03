"use client";

/**
 * Tells the liquid-glass nav and floating CTA (app/glass.css) what sits behind them.
 * As the page scrolls it sets data-nav-on and data-dock-on on <html> to "dark" or
 * "light", so their ink and tint flip to stay readable.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Is the first painted background under this point dark? */
function darkAt(x: number, y: number) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest(".snav, .dock, .intro")) continue;
    let n: Element | null = el;
    while (n) {
      if (n.tagName === "IMG") return true;
      const m = getComputedStyle(n).backgroundColor.match(/rgba?\(([^)]+)\)/);
      if (m) {
        const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
        if (a > 0.5) return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
      }
      n = n.parentElement;
    }
  }
  return false;
}

export default function Glass() {
  const path = usePathname();
  useEffect(() => {
    const html = document.documentElement;
    let raf = 0;
    const sample = () => {
      raf = 0;
      html.dataset.navOn = darkAt(innerWidth / 2, 40) ? "dark" : "light";
      html.dataset.dockOn = darkAt(innerWidth / 2, innerHeight - 40) ? "dark" : "light";
    };
    const tick = () => { if (!raf) raf = requestAnimationFrame(sample); };
    sample();
    // Pages and photos settle in after the first frame; look again once they have.
    const later = [setTimeout(sample, 300), setTimeout(sample, 1200)];
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => {
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      later.forEach(clearTimeout);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [path]);
  return null;
}
