"use client";

import React from "react";
import FlowacordLogo from "./FlowacordLogo";
import { motion } from "framer-motion";
import { BarChart3, ShieldCheck, MessageSquare, TrendingUp, Sparkles } from "lucide-react";
import { FadeInWhenVisible, ScaleUpWhenVisible, customEase } from "./MotionWrappers";

export default function ControlFreaksSection() {
  return (
    <section id="dashboard" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            EXECUTIVE INTELLIGENCE & MIS
          </div>
          <h2 className="section-title section-title-center">
            Built for decision makers.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            A single glass pane for the business owner. Real-time cash flow, live sales pipeline,
            pending approvals, and automated AI alerts — accessible anytime from phone or desktop.
          </p>
        </FadeInWhenVisible>

        {/* Desktop App Mockup with Left & Right Callouts */}
        <div className="control-freaks-layout">
          {/* Left Callouts */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: customEase }}
            className="control-freaks-left"
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <div className="enterprise-card" style={{ padding: "26px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--brand-secondary)", fontWeight: 700, letterSpacing: "0.06em" }}>
                  UNIFIED MIS REPORTING
                </span>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(113, 102, 243, 0.12)", border: "1px solid rgba(206, 180, 245, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-light)" }}>
                  <BarChart3 size={16} strokeWidth={2.2} />
                </div>
              </div>
              <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-white)", marginBottom: "6px" }}>
                Zero End-of-Month Lag
              </h4>
              <p style={{ fontSize: "13px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                Consolidate multi-branch accounts, inventory, and pending collections in real time without waiting for accountants.
              </p>
            </div>

            <div className="enterprise-card" style={{ padding: "26px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--brand-secondary)", fontWeight: 700, letterSpacing: "0.06em" }}>
                  ROLE-BASED GOVERNANCE
                </span>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(113, 102, 243, 0.12)", border: "1px solid rgba(206, 180, 245, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-light)" }}>
                  <ShieldCheck size={16} strokeWidth={2.2} />
                </div>
              </div>
              <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-white)", marginBottom: "6px" }}>
                Strict Financial Privacy
              </h4>
              <p style={{ fontSize: "13px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                Field reps see only their assigned accounts, while confidential margins and bank balances stay exclusive to owners.
              </p>
            </div>
          </motion.div>

          {/* Center App Window */}
          <div className="control-freaks-center">
            <ScaleUpWhenVisible amount={0.2} initialScale={0.92}>
              <div
                style={{
                  width: "100%",
                  backgroundColor: "#0A091E",
                  border: "1px solid rgba(159, 142, 244, 0.2)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 25px 60px rgba(0,0,0,0.85)",
                }}
              >
                {/* Window Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 20px",
                    backgroundColor: "#110E2E",
                    borderBottom: "1px solid rgba(159, 142, 244, 0.12)",
                    overflowX: "auto",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FF5F56", display: "inline-block" }} />
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FFBD2E", display: "inline-block" }} />
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#27C93F", display: "inline-block" }} />
                  </div>

                  {/* Tabs */}
                  <div style={{ display: "flex", gap: "16px", fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.04em", flexShrink: 0 }}>
                    <span style={{ color: "var(--text-white)", borderBottom: "2px solid var(--brand-secondary)", paddingBottom: "2px" }}>
                      COMPANY MIS
                    </span>
                    <span style={{ color: "var(--text-gray-400)", cursor: "pointer" }}>
                      OUTSTANDINGS
                    </span>
                    <span style={{ color: "var(--text-gray-400)", cursor: "pointer" }}>
                      SALES REPS
                    </span>
                    <span style={{ color: "var(--text-gray-400)", cursor: "pointer" }}>
                      AUDIT LOG
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#10B981" }} />
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--brand-secondary)", fontWeight: 600 }}>
                      LIVE SYNC
                    </span>
                  </div>
                </div>

                {/* Dashboard Metrics */}
                <div style={{ padding: "24px" }}>
                  <div className="control-freaks-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "20px" }}>
                    <div style={{ backgroundColor: "#15123A", padding: "16px", borderRadius: "10px", border: "1px solid rgba(159, 142, 244, 0.12)" }}>
                      <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--text-gray-400)", marginBottom: "4px" }}>
                        TODAY BILLING
                      </div>
                      <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--text-white)" }}>
                        ₹ 8,42,500
                      </div>
                      <div style={{ fontSize: "11px", color: "#10B981", marginTop: "4px", fontWeight: 600 }}>
                        +14.2% vs yesterday
                      </div>
                    </div>
                    <div style={{ backgroundColor: "#15123A", padding: "16px", borderRadius: "10px", border: "1px solid rgba(159, 142, 244, 0.12)" }}>
                      <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--text-gray-400)", marginBottom: "4px" }}>
                        TOTAL RECEIVABLES
                      </div>
                      <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--text-white)" }}>
                        ₹ 42.8 Lakh
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--brand-secondary)", marginTop: "4px", fontWeight: 600 }}>
                        61% within 30 days
                      </div>
                    </div>
                    <div style={{ backgroundColor: "#15123A", padding: "16px", borderRadius: "10px", border: "1px solid rgba(159, 142, 244, 0.12)" }}>
                      <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--text-gray-400)", marginBottom: "4px" }}>
                        FIELD REPS ACTIVE
                      </div>
                      <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--text-white)" }}>
                        18 / 20
                      </div>
                      <div style={{ fontSize: "11px", color: "#10B981", marginTop: "4px", fontWeight: 600 }}>
                        90% on-route check-in
                      </div>
                    </div>
                  </div>

                  {/* Visual Graph Preview */}
                  <div
                    style={{
                      height: "120px",
                      backgroundColor: "#110E2E",
                      borderRadius: "10px",
                      border: "1px solid rgba(159, 142, 244, 0.12)",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "16px 20px",
                      gap: "8px",
                      justifyContent: "space-between",
                    }}
                  >
                    {[40, 55, 35, 70, 60, 85, 95, 75, 90, 80, 100, 88].map((h, i) => (
                      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                        <div
                          style={{
                            width: "100%",
                            maxWidth: "28px",
                            height: `${h}%`,
                            background: i === 10 ? "var(--brand-primary)" : "rgba(113, 102, 243, 0.28)",
                            borderRadius: "4px 4px 0 0",
                            transition: "height 0.3s ease",
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* AI Advisory Note */}
                  <div
                    style={{
                      marginTop: "16px",
                      padding: "12px 16px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(113, 102, 243, 0.12)",
                      border: "1px solid rgba(113, 102, 243, 0.25)",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                    }}
                  >
                    <Sparkles size={16} strokeWidth={2.2} style={{ color: "var(--brand-light)", flexShrink: 0, marginTop: "2px" }} />
                    <div style={{ fontSize: "12px", color: "var(--brand-light)", lineHeight: "1.5" }}>
                      <strong>FLOWACORD AI ADVISORY:</strong> 4 dealer accounts have exceeded credit terms by 15+ days. Automated WhatsApp payment links dispatched with dynamic QR codes.
                    </div>
                  </div>
                </div>
              </div>
            </ScaleUpWhenVisible>
          </div>

          {/* Right Callouts */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: customEase }}
            className="control-freaks-right"
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <div className="enterprise-card" style={{ padding: "26px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--brand-secondary)", fontWeight: 700, letterSpacing: "0.06em" }}>
                  AUTOMATED WHATSAPP DIGEST
                </span>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(113, 102, 243, 0.12)", border: "1px solid rgba(206, 180, 245, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-light)" }}>
                  <MessageSquare size={16} strokeWidth={2.2} />
                </div>
              </div>
              <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-white)", marginBottom: "6px" }}>
                Daily 8:00 PM Summary
              </h4>
              <p style={{ fontSize: "13px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                Receive a crisp executive summary of daily billings, collections, and team attendance directly on your phone every evening.
              </p>
            </div>

            <div className="enterprise-card" style={{ padding: "26px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--brand-secondary)", fontWeight: 700, letterSpacing: "0.06em" }}>
                  PREDICTIVE CASH FLOW
                </span>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(113, 102, 243, 0.12)", border: "1px solid rgba(206, 180, 245, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-light)" }}>
                  <TrendingUp size={16} strokeWidth={2.2} />
                </div>
              </div>
              <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-white)", marginBottom: "6px" }}>
                Intelligent Forecasting
              </h4>
              <p style={{ fontSize: "13px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                Flowacord analyzes payment histories to project 30-day incoming receivables and impending vendor payment obligations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
