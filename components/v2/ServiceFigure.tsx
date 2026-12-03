"use client";

/**
 * A small moving line drawing (from @lucasmarkes/hairline) that stands for one service.
 * It answers the pointer, plays on its own until someone hovers, and rests under
 * reduced motion. Services without a fitting figure render nothing.
 */
import {
  Basket, Branches, Cabinet, Drawer, Exploded, Hub, Keyboard, Laptop, Padlock, Patch, Phone,
  Plot, Plug, Query, Relay, Settle, Slow, Terminal, Turntable, type HairlineProps,
} from "@lucasmarkes/hairline/react";
import type { ComponentType } from "react";

const figures: Record<string, ComponentType<HairlineProps>> = {
  "web-apps-saas": Laptop,
  "mobile-apps": Phone,
  "websites-ecommerce": Basket,
  "apis-backend": Terminal,
  "custom-erp-crm": Drawer,
  "mvp-for-startups": Branches,
  "ai-agents-chatbots": Relay,
  "llm-rag-integration": Query,
  "data-dashboards": Plot,
  "ml-computer-vision": Turntable,
  "workflow-automation": Slow,
  "whatsapp-payments": Plug,
  "cloud-devops": Cabinet,
  "legacy-modernisation": Settle,
  "ui-ux-design": Exploded,
  "fractional-cto": Hub,
  "qa-security-performance": Padlock,
  "maintenance-amc": Patch,
  "dedicated-developers": Keyboard,
};

export default function ServiceFigure({ slug, label }: { slug: string; label: string }) {
  const Figure = figures[slug];
  if (!Figure) return null;
  return (
    <figure className="v2-fig">
      <Figure className="v2-fig__art" theme="light" play intensity={0.6} label={label} />
    </figure>
  );
}
