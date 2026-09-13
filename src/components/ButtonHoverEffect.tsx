"use client";

import { useEffect } from "react";

/**
 * Global component that tracks mouse position on .btn-primary and .btn-secondary
 * buttons and sets --mouse-x / --mouse-y CSS custom properties for the radial
 * fill hover effect defined in globals.css.
 */
export default function ButtonHoverEffect() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      target.style.setProperty("--mouse-x", `${x}px`);
      target.style.setProperty("--mouse-y", `${y}px`);
    };

    const attachListeners = () => {
      const buttons = document.querySelectorAll<HTMLElement>(
        ".btn-primary, .btn-secondary"
      );
      buttons.forEach((btn) => {
        btn.addEventListener("mousemove", handleMouseMove as EventListener);
      });
      return buttons;
    };

    // Attach initially
    let buttons = attachListeners();

    // Re-attach on DOM changes (for dynamically rendered buttons)
    const observer = new MutationObserver(() => {
      // Clean up old listeners
      buttons.forEach((btn) => {
        btn.removeEventListener("mousemove", handleMouseMove as EventListener);
      });
      buttons = attachListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      buttons.forEach((btn) => {
        btn.removeEventListener("mousemove", handleMouseMove as EventListener);
      });
      observer.disconnect();
    };
  }, []);

  return null;
}
