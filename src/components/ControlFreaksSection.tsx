"use client";

import React from "react";
import { FadeInWhenVisible, ScaleUpWhenVisible } from "./MotionWrappers";

const leftCards = [
  {
    title: "Today's figures, not last month's",
    body: "Cash and bank, sales, outstanding bills and collections come from your live books, so you don't wait for a month-end report.",
  },
  {
    title: "You decide who sees what",
    body: "Invite your accountant, partners and managers. Each person sees only the companies and sections you allow.",
  },
];

const rightCards = [
  {
    title: "Collections on WhatsApp every morning",
    body: "A short WhatsApp message each morning lists your collections, taken from your Tally books.",
  },
  {
    title: "Health check and a “Pay these by” list",
    body: "Worked out from your live books using bill ageing and due dates.",
  },
];

// Illustrative sample data for the mock window below. Not real results.
//   keeps the rupee sign on the same line as the amount.
const sampleStats = [
  { label: "Billed today", value: "₹ 8,42,500" },
  { label: "Receivable", value: "₹ 42.8 lakh", note: "61% within 30 days" },
  { label: "Field visits today", value: "18", note: "Checked in by your team" },
];

const sampleMonths = [
  { m: "J", name: "January", h: 42 },
  { m: "F", name: "February", h: 56 },
  { m: "M", name: "March", h: 38 },
  { m: "A", name: "April", h: 68 },
  { m: "M", name: "May", h: 60 },
  { m: "J", name: "June", h: 82 },
  { m: "J", name: "July", h: 90 },
  { m: "A", name: "August", h: 74 },
  { m: "S", name: "September", h: 88 },
  { m: "O", name: "October", h: 80 },
  { m: "N", name: "November", h: 100 },
  { m: "D", name: "December", h: 85 },
];
const PEAK = 10;

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="enterprise-card" style={{ padding: "24px 22px", minWidth: 0 }}>
      <h3 style={{ fontSize: "16px", fontWeight: 700, lineHeight: 1.35, color: "var(--text-white)", marginBottom: "8px" }}>
        {title}
      </h3>
      <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-gray-300)" }}>{body}</p>
    </div>
  );
}

export default function ControlFreaksSection() {
  return (
    <section id="dashboard" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 className="section-title section-title-center">Know where your money is</h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FlowBiz reads your TallyPrime or Tally.ERP 9 books, so you can check them on your phone or
            desktop at any time.
          </p>
        </FadeInWhenVisible>

        {/*
          Side columns keep a 220px floor; the mock window takes what is left, up to 600px.
          Below 1040px globals.css stacks everything (display: flex), so this template is ignored there.
        */}
        <div
          className="control-freaks-layout"
          style={{ gridTemplateColumns: "minmax(220px, 1fr) minmax(0, 600px) minmax(220px, 1fr)" }}
        >
          <FadeInWhenVisible
            amount={0.2}
            className="control-freaks-left"
            style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: 0 }}
          >
            {leftCards.map((card) => (
              <Card key={card.title} {...card} />
            ))}
          </FadeInWhenVisible>

          {/* maxWidth only matters when stacked (<=1040px); on desktop the grid track caps it at 600px */}
          <div className="control-freaks-center" style={{ minWidth: 0, maxWidth: "720px" }}>
            <ScaleUpWhenVisible amount={0.2} initialScale={0.96}>
              <div
                role="img"
                aria-label="Sample FlowBiz overview screen with billing, receivables, field visits and a monthly collections chart"
                style={{
                  width: "100%",
                  maxWidth: "100%",
                  backgroundColor: "#0A091E",
                  border: "1px solid rgba(159, 142, 244, 0.2)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 25px 60px rgba(0,0,0,0.85)",
                }}
              >
                {/* Window header */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px 16px",
                    padding: "12px clamp(14px, 3vw, 20px)",
                    backgroundColor: "#110E2E",
                    borderBottom: "1px solid rgba(159, 142, 244, 0.12)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                    <div style={{ display: "flex", gap: "6px", flexShrink: 0 }} aria-hidden="true">
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FF5F56" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#27C93F" }} />
                    </div>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-white)" }}>FlowBiz · Overview</span>
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--text-gray-400)" }}>Sample data</span>
                </div>

                <div style={{ padding: "clamp(14px, 3vw, 24px)" }}>
                  {/* Stat tiles: 3 across, then 2 + 1, then stacked */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
                    {sampleStats.map((s) => (
                      <div
                        key={s.label}
                        style={{
                          flex: "1 1 140px",
                          minWidth: 0,
                          backgroundColor: "#15123A",
                          padding: "14px",
                          borderRadius: "10px",
                          border: "1px solid rgba(159, 142, 244, 0.12)",
                        }}
                      >
                        <div style={{ fontSize: "12px", color: "var(--text-gray-400)", marginBottom: "4px" }}>{s.label}</div>
                        <div style={{ fontSize: "18px", fontWeight: 800, color: "var(--text-white)" }}>{s.value}</div>
                        {s.note && (
                          <div style={{ fontSize: "11px", color: "var(--brand-secondary)", marginTop: "4px", fontWeight: 600 }}>
                            {s.note}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Monthly collections chart */}
                  <div
                    style={{
                      backgroundColor: "#110E2E",
                      borderRadius: "10px",
                      border: "1px solid rgba(159, 142, 244, 0.12)",
                      padding: "14px clamp(12px, 3vw, 20px)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "4px 12px",
                        marginBottom: "14px",
                      }}
                    >
                      <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-gray-100)" }}>Collections by month</span>
                      <span style={{ fontSize: "11px", color: "var(--text-gray-400)" }}>Highest: ₹18.4 lakh in Nov</span>
                    </div>

                    <div style={{ display: "flex", gap: "clamp(3px, 1vw, 8px)" }}>
                      {sampleMonths.map((bar, i) => (
                        <div
                          key={bar.name}
                          title={bar.name}
                          style={{
                            flex: "1 1 0",
                            minWidth: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          {/* Fixed-height plot area so bar heights stay proportional */}
                          <div
                            style={{
                              height: "96px",
                              width: "100%",
                              display: "flex",
                              alignItems: "flex-end",
                              justifyContent: "center",
                            }}
                          >
                            <div
                              style={{
                                width: "100%",
                                maxWidth: "28px",
                                height: `${bar.h}%`,
                                background:
                                  i === PEAK
                                    ? "linear-gradient(180deg, #CEB4F5 0%, #7166F3 100%)"
                                    : "linear-gradient(180deg, rgba(131, 119, 247, 0.55) 0%, rgba(113, 102, 243, 0.18) 100%)",
                                borderRadius: "4px 4px 2px 2px",
                                border:
                                  i === PEAK ? "1px solid rgba(206, 180, 245, 0.8)" : "1px solid rgba(159, 142, 244, 0.15)",
                              }}
                            />
                          </div>
                          <span
                            style={{
                              fontSize: "11px",
                              lineHeight: 1,
                              fontWeight: i === PEAK ? 700 : 500,
                              color: i === PEAK ? "var(--brand-secondary)" : "var(--text-gray-400)",
                            }}
                          >
                            {bar.m}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Overdue note */}
                  <div
                    style={{
                      marginTop: "16px",
                      padding: "12px 14px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(113, 102, 243, 0.12)",
                      border: "1px solid rgba(113, 102, 243, 0.25)",
                      fontSize: "12px",
                      lineHeight: 1.5,
                      color: "var(--brand-light)",
                    }}
                  >
                    <strong>Overdue:</strong> 4 customers are more than 15 days past their credit period. WhatsApp
                    reminders with a payment link are ready to send.
                  </div>
                </div>
              </div>
            </ScaleUpWhenVisible>
          </div>

          <FadeInWhenVisible
            amount={0.2}
            className="control-freaks-right"
            style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: 0 }}
          >
            {rightCards.map((card) => (
              <Card key={card.title} {...card} />
            ))}
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
}
