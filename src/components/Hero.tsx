"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import HeroNav from "./HeroNav";
import { customEase } from "./MotionWrappers";
import { HERO_PRODUCTS, ProductMark, ProductName } from "./heroProducts";

const TICKER_ITEMS = [
  "Keep Tally intact",
  "2-way Tally sync",
  "WhatsApp payment reminders",
  "Map-area check-ins",
  "Approvals in one tap",
  "Built for Indian businesses",
  "Phone-first HR",
];

/** One entrance sequence for the whole hero: each block rises in a beat after the last. */
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: customEase },
});

/**
 * Lights the product cards' surface and border around the pointer. The light follows the
 * pointer anywhere in the hero, so the card edges start to glow as it comes near them.
 * On touch screens the cards light up where they are tapped.
 */
function useCardSpotlight(areaRef: React.RefObject<HTMLElement | null>, dockRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const area = areaRef.current;
    const dock = dockRef.current;
    if (!area || !dock) return;

    let frame = 0;
    let fadeTimer: number | undefined;
    let pointerX = 0;
    let pointerY = 0;

    const paint = () => {
      frame = 0;
      dock.querySelectorAll<HTMLElement>(".hero-pcard").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--x", `${pointerX - rect.left}px`);
        card.style.setProperty("--y", `${pointerY - rect.top}px`);
      });
    };

    const light = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      dock.classList.add("is-lit");
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const dim = () => dock.classList.remove("is-lit");

    const onAreaMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") light(e);
    };
    const onAreaLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") dim();
    };
    const onDockDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      window.clearTimeout(fadeTimer);
      light(e);
    };
    const onDockUp = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      fadeTimer = window.setTimeout(dim, 700);
    };

    area.addEventListener("pointermove", onAreaMove, { passive: true });
    area.addEventListener("pointerleave", onAreaLeave);
    dock.addEventListener("pointerdown", onDockDown, { passive: true });
    dock.addEventListener("pointerup", onDockUp);
    dock.addEventListener("pointercancel", onDockUp);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      area.removeEventListener("pointermove", onAreaMove);
      area.removeEventListener("pointerleave", onAreaLeave);
      dock.removeEventListener("pointerdown", onDockDown);
      dock.removeEventListener("pointerup", onDockUp);
      dock.removeEventListener("pointercancel", onDockUp);
    };
  }, [areaRef, dockRef]);
}

/**
 * Pauses the hero's looping work (background video, card beams, ticker) while the hero is off screen,
 * so it doesn't compete with scrolling further down the page.
 */
function usePauseWhenHidden(sectionRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    const video = section.querySelector("video");
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      section.classList.toggle("is-offscreen", !visible);
      if (!video) return;
      if (visible) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  useCardSpotlight(sectionRef, dockRef);
  usePauseWhenHidden(sectionRef);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} className="hero">
        {/* Background: the motion video with its colour wash, unchanged */}
        <div className="hero-bg" aria-hidden="true">
          <video autoPlay loop muted playsInline poster="/hero-bg-image.jpg" className="hero-bg-video">
            <source src="/hero-motion-bg-clean.mp4" type="video/mp4" />
          </video>
          <div className="hero-bg-wash" />
          {/* Darkens the centre slightly so the centred text stays easy to read */}
          <div className="hero-bg-focus" />
          <div className="hero-bg-fade" />
        </div>

        <div className="hero-inner">
          <HeroNav />

          <div className="hero-main">
            <motion.p className="hero-badge" {...rise(0.15)}>
              <span className="hero-badge-dot" aria-hidden="true" />
              Connects to Tally, WhatsApp &amp; your team&apos;s phones
            </motion.p>

            <motion.h1 className="hero-title" {...rise(0.24)}>
              Build Business, Your&nbsp;Way.
              <br />
              Make It <span className="hero-title-accent">Smarter.</span>
            </motion.h1>

            <motion.p className="hero-subtitle" {...rise(0.34)}>
              Don&apos;t replace everything. Connect everything. Flowacord brings your people, processes,
              data and existing technology into seamless alignment.
            </motion.p>

            <motion.div className="hero-ctas" {...rise(0.44)}>
              <a href="#contact" className="btn-primary hero-cta">
                Book an executive demo
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href="#architecture" className="btn-secondary hero-cta">
                How Flowacord works
              </a>
            </motion.div>

            <motion.div className="hero-products" {...rise(0.56)}>
              <p className="hero-products-label">Our products</p>
              <div ref={dockRef} className="hero-dock">
                {HERO_PRODUCTS.map((product) => (
                  // The frame carries the blurred glow that trails the border beam
                  <div key={product.key} className="hero-pcard-frame">
                    <a href={product.href} className="hero-pcard">
                      <span className="hero-pcard-head">
                        <ProductMark product={product} size={32} />
                        <span className="hero-pcard-name">
                          <ProductName product={product} />
                        </span>
                        <span className="hero-pcard-explore" aria-hidden="true">
                          Explore
                          <ArrowRight size={13} />
                        </span>
                      </span>
                      <span className="hero-pcard-desc">{product.description}</span>
                      <span className="hero-pcard-chips">
                        {product.highlights.map((highlight) => (
                          <span key={highlight} className="hero-chip">
                            {highlight}
                          </span>
                        ))}
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Feature ticker. Each track holds the list twice so it never runs short on wide screens. */}
        <div className="hero-ticker">
          <div className="hero-ticker-inner">
            {[0, 1].map((track) => (
              <div key={track} className="hero-ticker-track">
                {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                  <span
                    key={idx}
                    className="hero-ticker-item"
                    // Screen readers hear the list once; the repeats are only there to fill the loop.
                    aria-hidden={track === 1 || idx >= TICKER_ITEMS.length ? true : undefined}
                  >
                    <span className="hero-ticker-star" aria-hidden="true">
                      ✦
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
