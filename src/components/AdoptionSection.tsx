"use client";

import React from "react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

const steps = [
  {
    title: "Connect one system",
    desc: "Link FlowBiz to your TallyPrime or Tally.ERP 9 books. Your accountant keeps working in Tally as before.",
  },
  {
    title: "Fix one problem",
    desc: "Pick the task that takes the most time, such as chasing payments. FlowBiz can send WhatsApp and email reminders with a payment link.",
  },
  {
    title: "Bring your team in",
    desc: "Owners and accountants check the books on their phones. Staff check in, apply for leave and get one-tap approvals in FlowHRMS.",
  },
  {
    title: "Add what you need",
    desc: "Once the basics work, we build custom modules and connectors around the way your business runs.",
  },
];

// Two pairs of two: 4 across on wide screens, 2 x 2 on tablets, 1 column on phones.
// Avoids the 3 + 1 split a single auto-fit grid gives at in-between widths.
const pairGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
  gap: "20px",
  minWidth: 0,
};

function StepCard({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <StaggerItem style={{ minWidth: 0 }}>
      <div className="enterprise-card" style={{ padding: "26px 22px", height: "100%" }}>
        <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--brand-secondary)", marginBottom: "10px" }}>
          Step {n}
        </div>
        <h3 style={{ fontSize: "19px", fontWeight: 700, lineHeight: 1.3, color: "var(--text-white)", marginBottom: "10px" }}>
          {title}
        </h3>
        <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--text-gray-300)" }}>{desc}</p>
      </div>
    </StaggerItem>
  );
}

export default function AdoptionSection() {
  return (
    <section id="adoption" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 className="section-title section-title-center">Your Business, Your Way.</h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            You don&apos;t have to change everything at once. Start with one problem, connect one system,
            automate one process, and build from there.
          </p>
        </FadeInWhenVisible>

        <StaggerContainer
          staggerDelay={0.1}
          amount={0.2}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))",
            gap: "20px",
            marginBottom: "48px",
          }}
        >
          <div style={pairGrid}>
            <StepCard n={1} {...steps[0]} />
            <StepCard n={2} {...steps[1]} />
          </div>
          <div style={pairGrid}>
            <StepCard n={3} {...steps[2]} />
            <StepCard n={4} {...steps[3]} />
          </div>
        </StaggerContainer>

        <FadeInWhenVisible amount={0.2}>
          <div
            style={{
              maxWidth: "860px",
              margin: "0 auto",
              backgroundColor: "#0F0C28",
              border: "1px solid rgba(159, 142, 244, 0.2)",
              borderRadius: "16px",
              padding: "clamp(24px, 5vw, 36px) clamp(20px, 5vw, 40px)",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: "clamp(18px, 2.2vw, 24px)",
                fontWeight: 700,
                lineHeight: 1.45,
                color: "var(--text-white)",
              }}
            >
              The question is no longer whether your business will adopt technology. It is how fast you can adapt.
            </p>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
