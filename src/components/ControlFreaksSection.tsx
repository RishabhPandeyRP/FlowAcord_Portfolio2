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
                      backgroundColor: "#110E2E",
                      borderRadius: "10px",
                      border: "1px solid rgba(159, 142, 244, 0.12)",
                      padding: "16px 20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                    }}
                  >
                    {/* Graph Sub-header */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "11px",
                            fontWeight: 700,
                            letterSpacing: "0.05em",
                            color: "var(--brand-secondary)",
                            textTransform: "uppercase",
                          }}
                        >
                          Monthly Cash Inflow & Velocity
                        </span>
                        <span
                          style={{
                            fontSize: "10px",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            backgroundColor: "rgba(16, 185, 129, 0.15)",
                            color: "#10B981",
                            fontWeight: 600,
                          }}
                        >
                          +28.4% YoY
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "var(--text-gray-400)",
                        }}
                      >
                        Peak: ₹18.4L (Nov)
                      </span>
                    </div>

                    {/* Chart Bars */}
                    <div
                      style={{
                        height: "110px",
                        display: "flex",
                        alignItems: "flex-end",
                        gap: "8px",
                        justifyContent: "space-between",
                        position: "relative",
                        paddingTop: "6px",
                      }}
                    >
                      {/* Subtle horizontal baseline grid */}
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          top: "40%",
                          borderTop: "1px dashed rgba(159, 142, 244, 0.08)",
                          pointerEvents: "none",
                        }}
                      />
                      {[
                        { m: "Jan", h: 42 },
                        { m: "Feb", h: 56 },
                        { m: "Mar", h: 38 },
                        { m: "Apr", h: 68 },
                        { m: "May", h: 60 },
                        { m: "Jun", h: 82 },
                        { m: "Jul", h: 90 },
                        { m: "Aug", h: 74 },
                        { m: "Sep", h: 88 },
                        { m: "Oct", h: 80 },
                        { m: "Nov", h: 100 },
                        { m: "Dec", h: 85 },
                      ].map((bar, i) => (
                        <div
                          key={i}
                          style={{
                            flex: 1,
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <div
                            style={{
                              width: "100%",
                              maxWidth: "28px",
                              height: `${bar.h}%`,
                              background:
                                i === 10
                                  ? "linear-gradient(180deg, #CEB4F5 0%, #7166F3 100%)"
                                  : "linear-gradient(180deg, rgba(131, 119, 247, 0.55) 0%, rgba(113, 102, 243, 0.18) 100%)",
                              borderRadius: "4px 4px 2px 2px",
                              boxShadow:
                                i === 10
                                  ? "0 0 14px rgba(113, 102, 243, 0.55)"
                                  : "none",
                              border:
                                i === 10
                                  ? "1px solid rgba(206, 180, 245, 0.8)"
                                  : "1px solid rgba(159, 142, 244, 0.15)",
                              transition: "all 0.3s ease",
                            }}
                          />
                          <span
                            style={{
                              fontFamily: "var(--font-sans)",
                              fontSize: "10px",
                              fontWeight: i === 10 ? 700 : 500,
                              color: i === 10 ? "var(--brand-secondary)" : "var(--text-gray-400)",
                              letterSpacing: "0.02em",
                            }}
                          >
                            {bar.m}
                          </span>
                        </div>
                      ))}
                    </div>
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
