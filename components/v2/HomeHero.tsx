"use client";

/**
 * Home hero ("Night photo"): team photos crossfade slowly behind a deep green wash,
 * the same green as the page-load intro (#0b2622), so the intro lifts straight into it.
 * Each photo loads only when it is about to be shown, so the first view stays light.
 * A strip of services scrolls along the bottom edge. Visitors who prefer reduced
 * motion get the first photo and the strip, both still. Styles: app/home-hero.css.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import useCalm from "@/components/fx/useCalm";
import { Logo } from "@/components/Icons";
import { ArrowButton } from "@/components/v2/parts";
import { bookingHref } from "@/lib/site";
import "@/app/home-hero.css";
import "@/app/home-scroll.css";

const photos = ["team-laptops", "pair-coding", "team-whiteboard", "city-window", "workflow-automation", "analytics-dashboard", "young-team-walking"] as const;
const EVERY = 5000; // ms each photo stays on screen
// The moving services strip along the bottom edge.
const services = ["Web apps", "Mobile apps", "AI agents", "Workflow automation", "Integrations", "Data & dashboards", "LLM & RAG", "Cloud & DevOps", "Product design", "Custom ERP & CRM"];

export default function HomeHero() {
  const [on, setOn] = useState(0);
  const [loaded, setLoaded] = useState(2); // the first photo plus the next one
  const calm = useCalm();

  useEffect(() => {
    if (calm) return;
    const t = setInterval(() => {
      setOn((n) => (n + 1) % photos.length);
      setLoaded((l) => Math.min(photos.length, l + 1));
    }, EVERY);
    return () => clearInterval(t);
  }, [calm]);

  return (
    <header className="hh">
      {/* One layer for all photos, so scrolling can drift and fade it without touching the crossfade. */}
      <div className="hh__photos" aria-hidden="true">
        {photos.slice(0, loaded).map((p, i) => (
          <div key={p} className={`hh__bg${i === on ? " is-on" : ""}`}>
            <Image src={`/images/${p}.webp`} alt="" fill priority={i === 0} sizes="100vw" />
          </div>
        ))}
      </div>
      <div className="wrap hh__copy">
        <p className="hh__kicker">Software, AI and automation</p>
        <h1 className="v2-serif hh__h">Software and AI agents that run your routine work.</h1>
        <p className="hh__p">We design, build and run the systems your operations depend on, with one accountable team from the first call to launch.</p>
        <div className="hh__actions">
          <ArrowButton href={bookingHref} tone="light" analytics="booking_click">Book a 30-minute call</ArrowButton>
          <Link className="hh__alt" href="/services">Browse 20+ services</Link>
        </div>
      </div>
      <div className="hh__mq" aria-hidden="true">
        <div className="hh__mq-track">
          {[...services, ...services].map((w, n) => <span key={n}>{w}<Logo small reversed /></span>)}
        </div>
      </div>
    </header>
  );
}
