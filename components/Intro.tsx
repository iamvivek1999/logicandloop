"use client";

/**
 * Page-load intro, once per visit, on deep spruce so it flows into the dark
 * home hero. The logo's pieces fade in one by one and hold, the two Ls glide
 * apart, the brand line rises word by word with underlines drawing in, then
 * each word (left to right) flies into its twin in the nav, cross-fading from
 * the large serif into the nav's own type, while the Ls slide off the edges.
 * The nav's line pill appears under the arriving words and swaps each word in
 * the instant it lands, then the logo and the button blur in.
 *
 * The overlay is in the server HTML but hidden; an inline script in the layout
 * adds `intro-on` to <html> before first paint when it should play: not seen
 * this visit and no reduced-motion preference (`?intro=1` forces it, `?intro=0`
 * turns it off). The page is fully rendered underneath. Any click, key, wheel
 * or touch skips it, and a CSS failsafe removes it even if this script never runs.
 */
import { useCallback, useEffect, useRef } from "react";
import { MARK } from "./Icons";
import { INTRO_SEEN } from "@/lib/intro";

const words = [
  { t: "We", k: "key" },
  { t: "write the", k: "join" },
  { t: "Logic", k: "key" },
  { t: "you run the", k: "join" },
  { t: "Loop", k: "key" },
] as const;

// Timings in ms.
const c = {
  pieces: [0, 90, 190], // fade-in start of the L, the corner and the loop
  pieceDur: 260,
  hold1: 620, // logo on screen before it opens
  open: 560,
  rise: 520,
  stagger: 90,
  underline: 320,
  hold2: 850, // line on screen before it flies
  fly: 600,
  flyStagger: 70,
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const GLIDE = "cubic-bezier(0.65, 0, 0.35, 1)";
/** The box of an element's own text, leaving out icons such as the dropdown caret. */
const textRect = (el: Element) => {
  const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
  if (!node?.textContent) return el.getBoundingClientRect();
  const range = document.createRange();
  const text = node.textContent;
  range.setStart(node, text.length - text.trimStart().length);
  range.setEnd(node, text.trimEnd().length);
  return range.getBoundingClientRect();
};
const centreOf = (b: DOMRect) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  const play = useCallback(async (signal: { skip: boolean; dead: boolean }) => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("intro-on")) return;
    try {
      sessionStorage.setItem(INTRO_SEEN, "1");
    } catch {}

    // intro-merge: the nav's line pill is up, its words hidden until each one
    // lands (data-landed). intro-out: the rest of the nav blurs in. intro-tail:
    // the overlay stays up until the last piece has landed or left.
    const navWords = () => document.querySelectorAll<HTMLElement>(".snav__line > *");
    const finish = () => {
      html.classList.remove("intro-on");
      html.classList.add("intro-out", "intro-tail");
      setTimeout(() => html.classList.remove("intro-out"), 900);
    };
    const done = () => {
      html.classList.remove("intro-tail", "intro-merge");
      navWords().forEach((w) => delete w.dataset.landed);
      anims.forEach((a) => a.cancel());
    };

    const l = el.querySelector<SVGElement>(".intro__l")!;
    const r = el.querySelector<SVGElement>(".intro__r")!;
    const loop = el.querySelector<SVGElement>(".intro__loop")!;
    const bg = el.querySelector<HTMLElement>(".intro__bg")!;
    const row = el.querySelector<HTMLElement>(".intro__row")!;
    const line = el.querySelector<HTMLElement>(".intro__line")!;
    const outer = [...el.querySelectorAll<HTMLElement>(".intro__w")];
    const inner = outer.map((o) => o.querySelector<HTMLElement>(".intro__t")!);
    const alt = outer.map((o) => o.querySelector<HTMLElement>(".intro__alt")!);
    const rules = outer.map((o) => o.querySelector<HTMLElement>(".intro__u"));
    const anims: Animation[] = [];
    const go = (n: Element, k: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = n.animate(k, { fill: "both", ...o });
      anims.push(a);
      return a;
    };
    // Skipped by the visitor: jump to the end. Unmounted (or re-run): just stop.
    const stop = () => {
      if (!signal.dead) finish();
      done();
    };
    const halted = () => signal.skip || signal.dead;

    // 1. The logo: both Ls overlap at the centre of the line, the loop between them.
    const mid = (n: Element) => { const b = n.getBoundingClientRect(); return b.x + b.width / 2; };
    const centre = mid(line);
    const closedL = `translateX(${centre - mid(l)}px)`;
    const closedR = `translateX(${centre - mid(r)}px)`;
    go(row, [{ opacity: 1 }, { opacity: 1 }], { duration: 1 });
    inner.forEach((w) => go(w, [{ transform: "translateY(150%)" }, { transform: "translateY(150%)" }], { duration: 1 }));
    alt.forEach((a) => go(a, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }));
    rules.forEach((u) => u && go(u, [{ transform: "scaleX(0)" }, { transform: "scaleX(0)" }], { duration: 1 }));
    const pieces = [[l, closedL], [r, closedR], [loop, ""]] as const;
    // Each piece fades in where it stands, one after the other, no movement.
    pieces.forEach(([n, t], i) =>
      go(n, [{ transform: t || "none", opacity: 0 }, { transform: t || "none", opacity: 1 }], { duration: c.pieceDur, delay: c.pieces[i], easing: "ease-out" }));
    await wait(c.pieces[2] + c.pieceDur + c.hold1);
    if (halted()) return stop();

    // 2. The brackets glide apart (slow, fast, slow) and the loop gives way.
    go(loop, [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.7)" }], { duration: 220, easing: EASE });
    go(l, [{ transform: closedL, opacity: 1 }, { transform: "none", opacity: 1 }], { duration: c.open, easing: GLIDE });
    go(r, [{ transform: closedR, opacity: 1 }, { transform: "none", opacity: 1 }], { duration: c.open, easing: GLIDE });

    // 3. Words rise out of their masks, left to right; underlines draw in once each lands.
    await wait(c.open * 0.72);
    if (halted()) return stop();
    inner.forEach((w, i) => {
      go(w, [{ transform: "translateY(150%)" }, { transform: "translateY(0)" }], { duration: c.rise, delay: i * c.stagger, easing: EASE });
      const u = rules[i];
      if (u) go(u, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: c.underline, delay: i * c.stagger + c.rise * 0.8, easing: EASE });
    });
    await wait(4 * c.stagger + c.rise + c.underline * 0.6 + c.hold2);
    if (halted()) return stop();

    // 4. Into the nav: each word flies to its twin, left to right, shrinking and
    //    cross-fading into the nav's own type, while the Ls slide off the edges.
    const targets = [...navWords()];
    const lineShown = targets.length === outer.length && targets[0].getClientRects().length > 0;
    const lands: Promise<unknown>[] = [];
    outer.forEach((o, i) => {
      const delay = i * c.flyStagger;
      if (!lineShown) {
        lands.push(go(o, [{ transform: "none", opacity: 1 }, { transform: "translateY(-40vh) scale(.3)", opacity: 0 }], { duration: c.fly, delay, easing: GLIDE }).finished);
        return;
      }
      const k = parseFloat(getComputedStyle(targets[i]).fontSize) / parseFloat(getComputedStyle(o).fontSize);
      // Aim the twin's own text at the nav word's text. The box scales about its
      // centre, so the twin's offset from that centre shrinks by k on the way.
      const box = centreOf(o.getBoundingClientRect());
      const twin = centreOf(textRect(alt[i]));
      const goal = centreOf(textRect(targets[i]));
      const dx = goal.x - box.x - k * (twin.x - box.x);
      const dy = goal.y - box.y - k * (twin.y - box.y);
      const flight = go(o, [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }], { duration: c.fly, delay, easing: GLIDE });
      go(inner[i], [{ opacity: 1 }, { opacity: 1, offset: 0.2 }, { opacity: 0, offset: 0.7 }, { opacity: 0 }], { duration: c.fly, delay, easing: "linear" });
      // It lands on the white nav pill, so it takes on the nav's own ink as it arrives.
      const ink = getComputedStyle(targets[i]).color;
      go(alt[i], [{ opacity: 0 }, { opacity: 0, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 1, color: ink }], { duration: c.fly, delay, easing: "linear" });
      // The moment it lands, the nav shows its own word and this one goes, in the same frame.
      lands.push(flight.finished.then(() => {
        if (halted()) return;
        targets[i].dataset.landed = "";
        go(o, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 });
      }));
    });
    // Each L keeps going the way it opened, off its own side of the screen.
    const out = "cubic-bezier(0.55, 0, 0.85, 0.35)";
    const sl = l.getBoundingClientRect();
    const sr = r.getBoundingClientRect();
    const offL = `translateX(${-(sl.right + 40)}px)`;
    const offR = `translateX(${innerWidth - sr.left + 40}px)`;
    const exits = [
      go(l, [{ transform: "none", opacity: 1 }, { transform: offL, opacity: 1, offset: 0.8 }, { transform: offL, opacity: 0 }], { duration: c.fly + 80, easing: out }).finished,
      go(r, [{ transform: "none", opacity: 1 }, { transform: offR, opacity: 1, offset: 0.8 }, { transform: offR, opacity: 0 }], { duration: c.fly + 80, easing: out }).finished,
    ];
    go(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: c.fly * 0.7, delay: c.fly * 0.3, easing: "ease-out" });

    // 5. The empty line pill fades in under the arriving words; once all five
    //    have landed the logo and the button blur in, then the overlay goes.
    await wait(c.fly * 0.5);
    if (halted()) return stop();
    html.classList.add("intro-merge");
    await Promise.allSettled(lands);
    if (halted()) return stop();
    finish();
    await Promise.allSettled(exits);
    await wait(80);
    done();
  }, []);

  useEffect(() => {
    const signal = { skip: false, dead: false };
    const skip = () => {
      signal.skip = true;
      if (document.documentElement.classList.contains("intro-on")) {
        root.current?.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        document.documentElement.classList.remove("intro-on", "intro-tail", "intro-merge");
        document.querySelectorAll<HTMLElement>(".snav__line > [data-landed]").forEach((w) => delete w.dataset.landed);
      }
    };
    const evs = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    evs.forEach((e) => addEventListener(e, skip, { passive: true }));
    play(signal);
    const node = root.current;
    return () => {
      signal.dead = true;
      node?.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      evs.forEach((e) => removeEventListener(e, skip));
    };
  }, [play]);

  return (
    <div ref={root} className="intro" aria-hidden="true" inert>
      <div className="intro__bg" />
      <div className="intro__row">
        <svg className="intro__l" viewBox="0 0 100 100"><path d={MARK.l1} /></svg>
        <span className="intro__line">
          {words.map((w) => (
            <span key={w.t} className={`intro__w intro__w--${w.k}`}>
              <span className="intro__t">
                {w.t}
                {w.k === "key" && <span className="intro__u" />}
              </span>
              <span className="intro__alt">{w.t}</span>
            </span>
          ))}
          <svg className="intro__loop" viewBox="0 0 100 100"><path d={MARK.loop} /></svg>
        </span>
        <svg className="intro__r" viewBox="0 0 100 100"><path d={MARK.l2} /></svg>
      </div>
    </div>
  );
}
