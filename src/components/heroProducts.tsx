import React from "react";
import { BookOpenCheck, UserCheck, type LucideIcon } from "lucide-react";

export type HeroProduct = {
  key: "flowbiz" | "flowhrms";
  /** Second half of the name, shown in the accent colour: Flow + accent. */
  accent: string;
  /** The product's card further down this page. */
  href: string;
  /** The product's web app, used for "Sign in". */
  appUrl: string;
  icon: LucideIcon;
  /** One line, for menus. */
  tagline: string;
  /** One short line, for the hero cards. */
  description: string;
  highlights: [string, string];
};

export const HERO_PRODUCTS: HeroProduct[] = [
  {
    key: "flowbiz",
    accent: "Biz",
    href: "#product-flowbiz",
    appUrl: "https://biz.flowacord.com",
    icon: BookOpenCheck,
    tagline: "Your Tally books, live on every screen.",
    description: "Receivables, stock and reports, live from Tally.",
    highlights: ["2-way Tally sync", "WhatsApp reminders"],
  },
  {
    key: "flowhrms",
    accent: "HRMS",
    href: "#product-flowhrms",
    appUrl: "https://hrms.flowacord.com",
    icon: UserCheck,
    tagline: "Phone-first HR for Indian teams.",
    description: "Attendance, leave and approvals on mobile.",
    highlights: ["Map-area check-ins", "1-tap approvals"],
  },
];

/** The product's icon tile: the same gradient tile and icon used across the site. */
export function ProductMark({ product, size = 36 }: { product: HeroProduct; size?: number }) {
  const Icon = product.icon;
  return (
    <span className="product-mark" style={{ width: size, height: size }} aria-hidden="true">
      <Icon size={Math.round(size * 0.5)} strokeWidth={2.2} />
    </span>
  );
}

export function ProductName({ product }: { product: HeroProduct }) {
  return (
    <>
      Flow<span className="product-name-accent">{product.accent}</span>
    </>
  );
}
