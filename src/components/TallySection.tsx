"use client";

import React from "react";
import { FadeInWhenVisible } from "./MotionWrappers";

// A real sequence: what happens when a business on Tally starts using FlowBiz.
const steps = [
  {
    title: "Install the connector",
    desc: "The free FlowBiz connector goes on the computer where Tally is open.",
  },
  {
    title: "Your books come online",
    desc: "Ledgers, stock items and vouchers sync in the background while your team keeps working in Tally.",
  },
  {
    title: "Record entries anywhere",
    desc: "Sales, receipts and payments you add on the web or your phone are posted into Tally and checked, usually in about 3 seconds.",
  },
];

export default function TallySection() {
  return (
    <section id="tally" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(36px, 6vw, 56px)" }}>
          <h2 className="section-title section-title-center">Keep working in Tally</h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            You don&apos;t switch software. FlowBiz connects to the Tally you already use and shows the
            same books on the web and on your phone.
          </p>
        </FadeInWhenVisible>

        <FadeInWhenVisible amount={0.2}>
          <ol
            role="list"
            style={{
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))",
              gap: "20px",
              marginBottom: "24px",
            }}
          >
            {steps.map((step, idx) => (
              <li
                key={step.title}
                className="enterprise-card"
                style={{
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  padding: "28px 24px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    flexShrink: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(113, 102, 243, 0.15)",
                    border: "1px solid var(--brand-border-active)",
                    color: "var(--brand-light)",
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  {idx + 1}
                </span>
                <h3 style={{ fontSize: "19px", fontWeight: 700, lineHeight: 1.3, color: "var(--text-white)" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--text-gray-300)" }}>{step.desc}</p>
              </li>
            ))}
          </ol>

          <div
            style={{
              padding: "clamp(18px, 3vw, 24px) clamp(16px, 3vw, 32px)",
              backgroundColor: "var(--bg-card-subtle)",
              borderRadius: "14px",
              border: "1px solid rgba(159, 142, 244, 0.16)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px 24px",
            }}
          >
            <p style={{ flex: "1 1 260px", minWidth: 0, fontSize: "15px", lineHeight: 1.6, color: "var(--text-gray-100)" }}>
              Works with TallyPrime and Tally.ERP 9. If the Tally computer is off, your books stay online in FlowBiz.
            </p>
            <a
              href="#contact"
              className="btn-primary"
              style={{ minHeight: "44px", padding: "12px 24px", borderRadius: "9999px", fontSize: "14px" }}
            >
              Book a demo
            </a>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
