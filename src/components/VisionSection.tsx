"use client";

import React from "react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

const pillars = [
  {
    title: "Align",
    desc: "Your Tally books, sales team, staff and management work from the same numbers.",
  },
  {
    title: "Accelerate",
    desc: "One-tap approvals and automatic payment reminders replace paperwork and follow-up calls.",
  },
  {
    title: "Grow",
    desc: "Add branches and people without losing track of your accounts or your team.",
  },
];

const cardHeadingStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontSize: "14px",
  fontWeight: 600,
  color: "var(--brand-secondary)",
  marginBottom: "12px",
};

const quoteStyle: React.CSSProperties = {
  fontSize: "clamp(17px, 1.6vw, 19px)",
  fontWeight: 700,
  color: "var(--text-white)",
  lineHeight: 1.45,
};

export default function VisionSection() {
  return (
    <section id="philosophy" style={{ padding: "clamp(72px, 10vw, 100px) 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(24px, 4vw, 40px)" }}>
          <h2 className="section-title section-title-center">
            ALIGN. ACCELERATE. GROW.
          </h2>
        </FadeInWhenVisible>

        {/* Three pillars: flex-wrap so a lone third card spans the row on tablets */}
        <StaggerContainer
          staggerDelay={0.15}
          amount={0.2}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(16px, 2.4vw, 24px)",
            maxWidth: "1080px",
            margin: "0 auto clamp(40px, 6vw, 56px)",
          }}
        >
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.title} style={{ flex: "1 1 min(280px, 100%)", minWidth: 0, maxWidth: "100%" }}>
              <div
                className="enterprise-card"
                style={{
                  padding: "clamp(22px, 3vw, 32px) clamp(20px, 3vw, 28px)",
                  backgroundColor: "#0C0A24",
                  height: "100%",
                }}
              >
                <h3 style={{ fontSize: "22px", fontWeight: 800, color: "var(--text-white)", marginBottom: "10px" }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--text-gray-300)" }}>
                  {pillar.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Vision and promise */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
            gap: "clamp(16px, 2.4vw, 24px)",
            maxWidth: "1080px",
            margin: "0 auto",
          }}
        >
          <FadeInWhenVisible amount={0.2} style={{ minWidth: 0 }}>
            <div
              className="enterprise-card"
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid rgba(159, 142, 244, 0.16)",
                borderRadius: "14px",
                padding: "clamp(22px, 3.4vw, 36px)",
                height: "100%",
              }}
            >
              <h3 style={cardHeadingStyle}>Our vision</h3>
              <p style={quoteStyle}>
                &ldquo;To build technology that helps Indian businesses become more connected, intelligent, efficient, and globally competitive.&rdquo;
              </p>
            </div>
          </FadeInWhenVisible>

          <FadeInWhenVisible amount={0.2} delay={0.1} style={{ minWidth: 0 }}>
            <div
              className="enterprise-card"
              style={{
                backgroundColor: "#130F33",
                border: "1px solid rgba(159, 142, 244, 0.28)",
                borderRadius: "14px",
                padding: "clamp(22px, 3.4vw, 36px)",
                boxShadow: "0 10px 30px rgba(113, 102, 243, 0.15)",
                height: "100%",
              }}
            >
              <h3 style={{ ...cardHeadingStyle, color: "var(--brand-light)" }}>Our promise</h3>
              <p style={{ ...quoteStyle, marginBottom: "12px" }}>
                &ldquo;Align your business. Accelerate your execution. Grow with confidence.&rdquo;
              </p>
              <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--text-gray-300)" }}>
                In practice, that means working with the software you already use, not replacing it.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
}
