/**
 * The call-to-action button looks. Every CTA on the site is a <Cta> (components/Cta.tsx) and takes
 * the look set in CTA_LOOK below; the styles are in app/cta.css. Compare the looks at
 * localhost:3000/lab/cta (development only), then set the chosen id here.
 */
export const CTA_LOOKS = [
  { id: "arrow", label: "A: Arrow block", note: "Pill with a round mint arrow tile. The look of most pages." },
  { id: "sun", label: "B: Marigold pill", note: "Marigold pill with a warm glow; the outline pill beside it. The old home hero." },
  { id: "dot", label: "C: Pill and arrow dot", note: "Spruce pill with a marigold circle that turns on hover. The nav's “Let’s talk”." },
  { id: "square", label: "D: Editorial square", note: "Ink block with small corners and an inline arrow; fills marigold on hover." },
  { id: "raised", label: "E: Raised", note: "Marigold with an ink edge and a solid shadow that presses down on click." },
  { id: "sweep", label: "F: Colour sweep", note: "Spruce pill; marigold sweeps in from the left on hover." },
] as const;

export type CtaLook = (typeof CTA_LOOKS)[number]["id"];

/** The look used on the live site. */
export const CTA_LOOK: CtaLook = "arrow";

/** localStorage key the lab uses to try a look on every page (development only). */
export const CTA_TRY_KEY = "lab-cta-look";
