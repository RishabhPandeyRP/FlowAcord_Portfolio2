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
  return (
    <img
      src="/Artboard 1.svg"
      alt="Flowacord"
      style={{
        height: `${size}px`,
        width: "auto",
        display: "inline-block",
        userSelect: "none",
        filter: inverted ? "invert(1)" : undefined,
      }}
    />
  );
}

