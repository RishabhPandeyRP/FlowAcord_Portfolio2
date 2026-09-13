"use client";

import React from "react";
import { CheckCircle2, RefreshCw, Database, MessageSquare, ShieldCheck } from "lucide-react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

export default function TallySection() {
  return (
    <section id="tally" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            <span>03</span>
            <span style={{ opacity: 0.5 }}>—</span>
            <span>TALLY COMPATIBILITY</span>
          </div>
          <h2 className="section-title section-title-center">
            Keep Tally.<br />
            Keep what works.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            You do not need to replace Tally or retrain your accounts team. Flowacord integrates
            with supported Tally systems, unlocking live financial data for sales, operations, and leadership.
          </p>
        </FadeInWhenVisible>

        {/* 3 Pillar Cards */}
        <StaggerContainer
          staggerDelay={0.15}
          amount={0.2}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "28px",
            marginBottom: "48px",
          }}
        >
          {[
            {
              tag: "01 — ZERO MIGRATION",
              title: "Your accountants never change",
              desc: "Continue using established Tally vouchers, GST filing routines, and CA workflows. No expensive retraining or data migration hazards.",
              icon: Database,
            },
            {
              tag: "02 — AUTOMATED RECEIVABLES",
              title: "WhatsApp payment reminders",
              desc: "Automatically trigger polite WhatsApp payment follow-ups with attached ledger invoices and instant dynamic UPI payment links.",
              icon: MessageSquare,
            },
            {
              tag: "03 — TWO-WAY SALES SYNC",
              title: "Instant Tally voucher creation",
              desc: "Orders approved by managers in FlowBiz automatically post directly as sales orders or vouchers in Tally, eliminating manual re-entry.",
              icon: RefreshCw,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={idx}>
                <div
                  className="enterprise-card"
                  style={{
                    padding: "32px 26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                    height: "100%",
                    borderRadius: "14px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "11px",
                          fontWeight: 600,
                          color: "var(--brand-secondary)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {item.tag}
                      </span>
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "12px",
                          backgroundColor: "rgba(113, 102, 243, 0.15)",
                          border: "1px solid rgba(206, 180, 245, 0.3)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--brand-light)",
                          boxShadow: "0 4px 14px rgba(113, 102, 243, 0.2)",
                        }}
                      >
                        <Icon size={20} strokeWidth={2.2} />
                      </div>
                    </div>

                    <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--text-white)", marginBottom: "10px" }}>
                      {item.title}
                    </h3>

                    <p style={{ fontSize: "14px", lineHeight: "1.65", color: "var(--text-gray-300)" }}>
                      {item.desc}
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--brand-light)", fontSize: "12px", fontFamily: "var(--font-sans)" }}>
                    <CheckCircle2 size={16} strokeWidth={2.2} color="var(--accent-green)" />
                    <span>Verified Tally Prime Integration</span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Tally Assurance Banner */}
        <FadeInWhenVisible delay={0.2} amount={0.2}>
          <div
            style={{
              padding: "24px 32px",
              backgroundColor: "var(--bg-card-subtle)",
              borderRadius: "14px",
              border: "1px solid rgba(159, 142, 244, 0.16)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <ShieldCheck size={22} color="var(--accent-green)" strokeWidth={2.2} style={{ flexShrink: 0 }} />
              <div style={{ fontSize: "14px", color: "var(--text-white)" }}>
                <strong>Strict Data Integrity Guarantee:</strong> Flowacord works through secure, non-destructive APIs. Your core financial ledger is never overwritten.
              </div>
            </div>

            <a
              href="#contact"
              className="btn-primary"
              style={{
                fontSize: "13px",
                fontWeight: 600,
                padding: "11px 22px",
                borderRadius: "9999px",
                whiteSpace: "nowrap",
              }}
            >
              Schedule a Tally Sync Demo →
            </a>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
