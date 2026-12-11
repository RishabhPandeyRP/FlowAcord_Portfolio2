"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, MotionConfig, useInView } from "framer-motion";

// Standard high-end easing curve for smooth premium UI movement
export const customEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

/*
 * Scroll reveals are short and start as soon as an element's top edge is a little way into the
 * screen, whatever its height. Long, late reveals made fast scrolling show empty space, and
 * sideways offsets pushed content past the edge on phones, so every reveal is a small vertical lift.
 * The `amount` props are kept for existing callers but no longer delay the reveal.
 *
 * Reveals are driven by one shared, frame-throttled scroll check rather than "is it on screen right
 * now". Anything whose top has reached the reveal line is shown, including content the visitor has
 * already scrolled past: a quick flick, an anchor jump or a restored scroll position can never leave
 * a section blank.
 */
const REVEAL_LINE = 0.92; // fraction of the viewport height
const MAX_DISTANCE = 18;
const MAX_DURATION = 0.55;
const MAX_DELAY = 0.2;

const pendingReveals = new Map<Element, () => void>();
let sweepFrame = 0;

function sweepReveals() {
  sweepFrame = 0;
  const line = window.innerHeight * REVEAL_LINE;
  pendingReveals.forEach((reveal, el) => {
    if (el.getBoundingClientRect().top < line) {
      pendingReveals.delete(el);
      reveal();
    }
  });
  if (pendingReveals.size === 0) {
    window.removeEventListener("scroll", scheduleSweep);
    window.removeEventListener("resize", scheduleSweep);
  }
}

function scheduleSweep() {
  if (!sweepFrame) sweepFrame = requestAnimationFrame(sweepReveals);
}

function watchReveal(el: Element, reveal: () => void): () => void {
  if (pendingReveals.size === 0) {
    window.addEventListener("scroll", scheduleSweep, { passive: true });
    window.addEventListener("resize", scheduleSweep);
  }
  pendingReveals.set(el, reveal);
  scheduleSweep();
  return () => {
    pendingReveals.delete(el);
  };
}

/** True once the element has reached the reveal line; stays true. */
function useReveal(ref: React.RefObject<Element | null>): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return watchReveal(el, () => setShown(true));
  }, [ref]);
  return shown;
}

/** Honours the visitor's reduced-motion setting for every animation on the page. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  className?: string;
  style?: React.CSSProperties;
  amount?: number;
}

export function FadeInWhenVisible({
  children,
  delay = 0,
  duration = 0.65,
  direction = "up",
  distance = 30,
  className = "",
  style = {},
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useReveal(ref);
  const lift = Math.min(distance, MAX_DISTANCE);
  const initialY = direction === "none" ? 0 : direction === "down" ? -lift : lift;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: initialY }}
      animate={shown ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: Math.min(duration, MAX_DURATION),
        delay: Math.min(delay, MAX_DELAY),
        ease: customEase,
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  initialDelay?: number;
  className?: string;
  style?: React.CSSProperties;
  amount?: number;
}

export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  initialDelay = 0,
  className = "",
  style = {},
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useReveal(ref);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: Math.min(staggerDelay, 0.07),
        delayChildren: Math.min(initialDelay, 0.1),
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={shown ? "visible" : "hidden"}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  yOffset?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function StaggerItem({
  children,
  yOffset = 25,
  duration = 0.6,
  className = "",
  style = {},
}: StaggerItemProps) {
  const itemVariants = {
    hidden: { opacity: 0, y: Math.min(yOffset, MAX_DISTANCE) },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: Math.min(duration, MAX_DURATION),
        ease: customEase,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className} style={style}>
      {children}
    </motion.div>
  );
}

interface ScaleUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  initialScale?: number;
  className?: string;
  style?: React.CSSProperties;
  amount?: number;
}

export function ScaleUpWhenVisible({
  children,
  delay = 0,
  duration = 0.7,
  initialScale = 0.94,
  className = "",
  style = {},
}: ScaleUpProps) {
  // A scale-up from 0.94 made wide panels spill past the screen edge on phones; keep it subtle.
  const ref = useRef<HTMLDivElement>(null);
  const shown = useReveal(ref);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12, scale: Math.max(initialScale, 0.985) }}
      animate={shown ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{
        duration: Math.min(duration, MAX_DURATION),
        delay: Math.min(delay, MAX_DELAY),
        ease: customEase,
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export function AnimatedCounter({
  from = 0,
  to,
  duration = 1.6,
  prefix = "",
  suffix = "",
  decimals = 0,
}: CounterProps) {
  const [displayValue, setDisplayValue] = useState(from);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let frameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // Easing out cubic
      const easeVal = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * easeVal;
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, from, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
