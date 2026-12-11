"use client";

import React from "react";
import FlowacordLogo from "./FlowacordLogo";
import { FadeInWhenVisible } from "./MotionWrappers";

const productLinks = [
  { href: "#tally", label: "Works with Tally" },
  { href: "#flowbiz", label: "FlowBiz" },
  { href: "#flowhrms", label: "FlowHRMS" },
  { href: "#dashboard", label: "MIS dashboard" },
  { href: "#adoption", label: "Custom modules" },
];

const companyLinks = [
  { href: "#philosophy", label: "Our vision" },
  { href: "#industries", label: "Industries" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Book a demo" },
];

// Outer min (400) >= 2 x inner min (180) + max gap (40), so a group never stacks while groups sit side by side
const columnGap = "clamp(24px, 3vw, 40px)";

const pairStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
  gap: columnGap,
  minWidth: 0,
};

const columnHeadingStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontSize: "14px",
  fontWeight: 700,
  color: "var(--text-white)",
  marginBottom: "6px",
};

// 20px line + 10px top/bottom padding = 40px tap target, without bigger text
const tapTargetStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: "40px",
  padding: "10px 0",
  lineHeight: "20px",
  maxWidth: "100%",
  overflowWrap: "anywhere",
};

function FooterLink({ href, children, color = "var(--text-gray-300)" }: { href: string; children: React.ReactNode; color?: string }) {
  return (
    <a
      href={href}
      style={{ ...tapTargetStyle, color, transition: "color 0.2s" }}
      onMouseOver={(e) => (e.currentTarget.style.color = "#FFF")}
      onMouseOut={(e) => (e.currentTarget.style.color = color)}
    >
      {children}
    </a>
  );
}

function LinkList({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", fontSize: "14px" }}>
      {links.map((link) => (
        <li key={link.href + link.label}>
          <FooterLink href={link.href}>{link.label}</FooterLink>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--bg-black)", padding: "clamp(56px, 8vw, 80px) 0 40px 0" }}>
      <div className="site-wrapper">
        {/* Two groups of two columns: 1 column on phones, 2 x 2 on tablets, 4 across on desktop (no 3 + 1 orphan) */}
        <FadeInWhenVisible
          amount={0.15}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: columnGap,
            marginBottom: "clamp(40px, 6vw, 64px)",
          }}
        >
          <div style={pairStyle}>
            {/* Brand */}
            <div style={{ minWidth: 0 }}>
              <div style={{ marginBottom: "16px" }}>
                <FlowacordLogo size={30} textColor="#f5f5f5" acordColor="#ceb4f5" />
              </div>

              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--brand-secondary)",
                  letterSpacing: "0.06em",
                  marginBottom: "12px",
                }}
              >
                ALIGN. ACCELERATE. GROW.
              </div>

              <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--text-gray-400)", maxWidth: "320px", marginBottom: "16px" }}>
                Flowacord makes FlowBiz and FlowHRMS, business software that works with the tools you already use.
              </p>

              <div style={{ fontSize: "14px", color: "var(--brand-light)" }}>
                <strong>Founder:</strong> Ankit Kedia
              </div>
            </div>

            {/* Products */}
            <nav aria-label="Products" style={{ minWidth: 0 }}>
              <h2 style={columnHeadingStyle}>Products</h2>
              <LinkList links={productLinks} />
            </nav>
          </div>

          <div style={pairStyle}>
            {/* Company */}
            <nav aria-label="Company" style={{ minWidth: 0 }}>
              <h2 style={columnHeadingStyle}>Company</h2>
              <LinkList links={companyLinks} />
            </nav>

            {/* Contact */}
            <div style={{ minWidth: 0 }}>
              <h2 style={columnHeadingStyle}>Contact</h2>
              <address style={{ fontStyle: "normal", display: "flex", flexDirection: "column", alignItems: "flex-start", fontSize: "14px", color: "var(--text-gray-300)" }}>
                <span style={{ lineHeight: 1.6, padding: "10px 0" }}>
                  830, Jayadev Vihar, Lane No.5, Bhubaneswar 751013, Odisha, India
                </span>
                <FooterLink href="tel:+918908888880" color="var(--brand-light)">+91 89088 88880</FooterLink>
                <FooterLink href="mailto:info@flowacord.com" color="var(--brand-light)">info@flowacord.com</FooterLink>
                <span style={{ ...tapTargetStyle }}>www.flowacord.com</span>
              </address>
            </div>
          </div>
        </FadeInWhenVisible>

        {/* Copyright and trademark notice */}
        <div
          style={{
            borderTop: "1px solid var(--border-dark)",
            paddingTop: "28px",
            fontSize: "12px",
            color: "var(--text-gray-400)",
            fontFamily: "var(--font-sans)",
          }}
        >
          © {new Date().getFullYear()} Flowacord. All rights reserved.
        </div>
        <p style={{ marginTop: "14px", fontSize: "12px", lineHeight: 1.6, color: "var(--text-gray-400)", fontFamily: "var(--font-sans)", maxWidth: "760px" }}>
          FlowBiz is an independent product and is not made by or affiliated with Tally Solutions.
          Tally, TallyPrime and Tally.ERP 9 are trademarks of their respective owner.
        </p>
      </div>
    </footer>
  );
}
