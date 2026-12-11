"use client";

import React from "react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

// ids are linked from the header nav (HeroNav.tsx); keep them in sync.
const industries = [
  {
    id: "industry-manufacturing",
    title: "Manufacturing & engineering",
    desc: "Shop-floor staff check in on their phones, and payroll inputs come from approved attendance.",
  },
  {
    id: "industry-wholesale",
    title: "Wholesale & distribution",
    desc: "See what each dealer owes and send WhatsApp reminders with a payment link.",
  },
  {
    id: "industry-retail",
    title: "Multi-branch retail",
    desc: "Check sales, cash and bank for every outlet, and choose which outlets each manager can see.",
  },
  {
    id: "industry-services",
    title: "Professional services",
    desc: "Follow up on unpaid client invoices with email or WhatsApp reminders and a payment link.",
  },
  {
    id: "industry-logistics",
    title: "Logistics & transport",
    desc: "Drivers log trips for travel allowance and attach a photo as proof of each delivery.",
  },
  {
    id: "industry-healthcare",
    title: "Healthcare & pharma",
    desc: "Track medical reps' field visits and travel allowance, and see what each chemist owes.",
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 className="section-title section-title-center">How it fits your industry</h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Your accounting stays in Tally. We set up the rest around the work you do.
          </p>
        </FadeInWhenVisible>

        {/* 3 columns on desktop, 2 on tablets, 1 on phones (site-wrapper caps content at 1252px, so never 4) */}
        <StaggerContainer
          staggerDelay={0.08}
          amount={0.15}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: "20px",
          }}
        >
          {industries.map((ind) => (
            <StaggerItem key={ind.id} style={{ minWidth: 0 }}>
              <div
                id={ind.id}
                className="enterprise-card"
                style={{ scrollMarginTop: "96px", padding: "24px 22px", height: "100%" }}
              >
                <h3 style={{ fontSize: "18px", fontWeight: 700, lineHeight: 1.3, color: "var(--text-white)", marginBottom: "8px" }}>
                  {ind.title}
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-gray-300)" }}>{ind.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeInWhenVisible amount={0.2}>
          <div
            id="custom-solutions"
            className="enterprise-card"
            style={{
              scrollMarginTop: "96px",
              marginTop: "40px",
              padding: "clamp(24px, 5vw, 36px) clamp(20px, 5vw, 32px)",
              backgroundColor: "#0D0A26",
              borderRadius: "16px",
              border: "1px solid rgba(159, 142, 244, 0.2)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px 32px",
            }}
          >
            <div style={{ flex: "1 1 420px", minWidth: 0, maxWidth: "680px" }}>
              <h3 style={{ fontSize: "22px", fontWeight: 700, lineHeight: 1.3, color: "var(--text-white)", marginBottom: "8px" }}>
                Need something your business does differently?
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--text-gray-300)" }}>
                We build custom modules and connectors for your own workflow, such as a production form, an approval
                step or a link to another app you use.
              </p>
            </div>

            <a
              href="#contact"
              className="btn-primary"
              style={{
                minHeight: "44px",
                padding: "12px 24px",
                fontSize: "14px",
                borderRadius: "10px",
                maxWidth: "100%",
              }}
            >
              Discuss a custom module
            </a>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
