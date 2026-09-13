"use client";

import React from "react";

interface LogoProps {
  size?: number;
  textColor?: string;
  acordColor?: string;
  variant?: "full" | "icon";
  inverted?: boolean;
}

export default function FlowacordLogo({
  size = 28,
  textColor = "#FFFFFF",
  acordColor = "#ceb4f5",
  variant = "full",
  inverted = false,
}: LogoProps) {
  // Brand colors from brand guide
  const c1 = "#ceb4f5"; // light lavender
  const c2 = "#9f8ef4"; // medium purple
  const c3 = "#7166f3"; // vibrant purple
  const white = "#f5f5f5";

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", userSelect: "none" }}>
      {/* Icon Mark: 5 circles + right triangle */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Row 1 */}
        <circle cx="6" cy="6" r="4.8" fill={inverted ? "#080808" : c1} />
        <circle cx="18" cy="6" r="4.8" fill={inverted ? "rgba(8,8,8,0.7)" : c2} />
        <circle cx="30" cy="6" r="4.8" fill={inverted ? "rgba(8,8,8,0.45)" : c3} />

        {/* Row 2 */}
        <circle cx="6" cy="18" r="4.8" fill={inverted ? "rgba(8,8,8,0.7)" : c2} />
        {/* Right-angled triangle (right angle at top-left) */}
        <path
          d="M 13.2 13.2 L 22.8 13.2 L 13.2 22.8 Z"
          fill={inverted ? "#080808" : (inverted ? c2 : white)}
          rx="1"
        />

        {/* Row 3 */}
        <circle cx="6" cy="30" r="4.8" fill={inverted ? "rgba(8,8,8,0.45)" : c3} />
      </svg>

      {variant === "full" && (
        <span
          style={{
            fontFamily: "var(--font-poppins), var(--font-sans)",
            fontSize: `${size * 0.78}px`,
            letterSpacing: "-0.03em",
            display: "inline-flex",
            alignItems: "baseline",
            lineHeight: 1,
          }}
        >
          <span style={{ fontWeight: 800, color: textColor, fontStyle: "italic" }}>
            Flow
          </span>
          <span style={{ fontWeight: 500, color: acordColor }}>
            acord
          </span>
        </span>
      )}
    </div>
  );
}
