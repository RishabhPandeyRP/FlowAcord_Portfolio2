"use client";

import React from "react";
import { Factory, Truck, Store, Briefcase, Boxes, Stethoscope } from "lucide-react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

export default function IndustriesSection() {
  const industries = [
    {
      icon: Factory,
      tag: "01",
      title: "Manufacturing & Engineering",
      desc: "Connect factory floor job-work, raw material requisitions, and multi-tier purchase approvals directly with your back-office Tally accounting.",
    },
    {
      icon: Boxes,
      tag: "02",
      title: "Wholesale & Distribution",
      desc: "Equip field sales reps with mobile order booking, enforce dealer credit limits, and trigger automated WhatsApp payment reminders.",
    },
    {
      icon: Store,
      tag: "03",
      title: "Multi-Branch Retail Chains",
      desc: "Consolidate inventory visibility across city outlets, monitor daily counter cash receipts, and eliminate stock transfer discrepancies.",
    },
    {
      icon: Briefcase,
      tag: "04",
      title: "Professional & Corporate Services",
      desc: "Track client milestone deliverables, automate recurring retainer invoicing, and streamline consultant expense reimbursement workflows.",
    },
    {
      icon: Truck,
      tag: "05",
      title: "Logistics & Transport",
      desc: "Capture Proof of Delivery (POD) via WhatsApp, manage driver trip expenses on mobile, and automate freight bill generation.",
    },
    {
      icon: Stethoscope,
      tag: "06",
      title: "Healthcare & Pharmaceuticals",
      desc: "Track batch numbers, expiry alerts, MR field visits, chemist order booking, and compliant GST distribution invoicing.",
    },
  ];

  return (
    <section id="industries" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            TAILORED INDUSTRY SOLUTIONS
          </div>
          <h2 className="section-title section-title-center">
            Tailored for Indian Enterprise.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Every industry has unique workflows. Flowacord adapts to your specific operational DNA
            while keeping your core accounting rock-solid.
          </p>
        </FadeInWhenVisible>

        {/* 6 Industry Cards */}
        <StaggerContainer
          staggerDelay={0.1}
          amount={0.2}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <StaggerItem key={idx}>
                <div
                  className="enterprise-card"
                  style={{
                    padding: "30px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "16px",
                    height: "100%",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "14px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "var(--brand-secondary)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {ind.tag}
                      </span>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          backgroundColor: "#16133B",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--brand-light)",
                          border: "1px solid rgba(159, 142, 244, 0.16)",
                        }}
                      >
                        <Icon size={18} />
                      </div>
                    </div>

                    <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-white)", marginBottom: "8px" }}>
                      {ind.title}
                    </h3>

                    <p style={{ fontSize: "13px", lineHeight: "1.65", color: "var(--text-gray-300)" }}>
                      {ind.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Custom Solutions & Customization Banner (PDF Topic: Custom Solutions & Customization) */}
        <FadeInWhenVisible delay={0.2} amount={0.2}>
          <div
            id="custom-solutions"
            className="enterprise-card"
            style={{
              marginTop: "48px",
              padding: "36px 32px",
              backgroundColor: "#0D0A26",
              borderRadius: "16px",
              border: "1px solid rgba(159, 142, 244, 0.2)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              boxShadow: "0 10px 35px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    color: "var(--brand-light)",
                    backgroundColor: "rgba(206, 180, 245, 0.12)",
                    padding: "4px 12px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(206, 180, 245, 0.25)",
                  }}
                >
                  CUSTOM SOLUTIONS & ADAPTATION
                </span>
                <span style={{ fontSize: "12px", color: "var(--text-gray-400)" }}>Your Business, Your Way</span>
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-white)", marginBottom: "8px" }}>
                Need a bespoke module or proprietary workflow?
              </h3>
              <p style={{ fontSize: "14px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                Technology should adapt to your business — not the other way around. We engineer tailor-made modules,
                specialized production forms, custom approval hierarchies, and unique third-party API connectors that fit your exact operational DNA.
              </p>
            </div>

            <div>
              <a
                href="#contact"
                className="btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  fontSize: "13px",
                  fontWeight: 600,
                  borderRadius: "10px",
                }}
              >
                Discuss Custom Module →
              </a>
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
