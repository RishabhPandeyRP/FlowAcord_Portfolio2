"use client";

import React, { useState } from "react";
import { RefreshCw, BarChart3, BellRing, ArrowLeftRight, Sparkles, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible, customEase } from "./MotionWrappers";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";

export default function FlowBizSection() {
  const [activeTab, setActiveTab] = useState(0);

  const modules = [
    {
      id: "sync",
      label: "Live Tally Sync",
      icon: RefreshCw,
      title: "Your Tally books, online all day",
      description: "Install the free FlowBiz connector on the computer where Tally is open. Ledgers, stock items and every voucher come online in the background, and your team keeps working in Tally as before.",
      features: [
        "Masters and every voucher sync automatically, in the background",
        "Only what changed is sent, so sync stays fast even on large companies",
        "Several Tally computers on the same books, with automatic takeover if one goes offline",
        "Data stays online when the Tally computer is off, and catches up when it is back",
      ],
    },
    {
      id: "reports",
      label: "Reports & Receivables",
      icon: BarChart3,
      title: "Reports that match Tally to the paisa",
      description: "Trial Balance, P&L, Balance Sheet, Stock Summary, Day Book, Sales, Purchase and GST summary for any period, with drill-down from a total to the vouchers behind it.",
      features: [
        "Trial Balance, P&L and Balance Sheet computed from your own vouchers",
        "Who owes you and whom you owe, bill by bill, with ageing and due dates",
        "Party statements with the opening balance, to share or print as a PDF",
        "A health check of the business and a \"Pay these by\" list",
      ],
    },
    {
      id: "reminders",
      label: "Payment Reminders",
      icon: BellRing,
      title: "Reminders that collect, on your schedule",
      description: "FlowBiz follows up with customers who owe you by WhatsApp and email, so nobody has to chase payments by hand.",
      features: [
        "Daily, weekly, monthly, on chosen dates or every few days",
        "Rules for minimum days overdue and minimum amount; Sundays and holidays skipped",
        "Tone steps up from friendly to firm to final, each with a Razorpay payment link",
        "A morning digest of the day's collections",
      ],
    },
    {
      id: "entries",
      label: "Entries & Reconciliation",
      icon: ArrowLeftRight,
      title: "Two-way with Tally, and proof it matches",
      description: "Record sales, receipts and payments from the web or your phone. FlowBiz posts each one into Tally, reads it back to make sure it landed, and confirms.",
      features: [
        "Entries posted into Tally and verified, usually in about 3 seconds",
        "A data error, such as a ledger that does not exist, is shown at once",
        "Upload a bank or party statement (PDF or Excel) and see every line that does not match",
        "Check books with Tally compares voucher counts by month and type",
      ],
    },
    {
      id: "ai",
      label: "FlowBiz AI & Connect",
      icon: Sparkles,
      title: "AI that acts safely, and an app for your customers",
      description: "Ask about your business in plain words, and give your customers their own live view of bills and ledger with FlowBiz Connect.",
      features: [
        "Ask by typing or by voice: who owes the most, this month's sales, cash in hand",
        "AI drafts vouchers and reminders; nothing is posted until you confirm",
        "An MCP server lets AI assistants such as Claude read your books, with your permission",
        "FlowBiz Connect (paid add-on): customers see bills and ledger live and order from your price list",
      ],
    },
  ];

  return (
    <section id="flowbiz" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            FLOWBIZ: TALLY ON EVERY SCREEN
          </div>
          <h2 className="section-title section-title-center">
            Keep Tally. See everything.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FlowBiz puts your TallyPrime books online. Reports, outstanding bills, cash and bank are
            live on the web and on your phone, and entries you record in FlowBiz go into Tally within seconds.
          </p>
        </FadeInWhenVisible>

        {/* Tab Navigation */}
        <FadeInWhenVisible delay={0.1} amount={0.2}>
          <div className="flowbiz-tabs-wrapper">
            {modules.map((mod, idx) => {
              const Icon = mod.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 20px",
                    borderRadius: "9999px",
                    fontSize: "13px",
                    fontWeight: 600,
                    fontFamily: "var(--font-sans)",
                    backgroundColor: isActive ? "var(--brand-primary)" : "var(--bg-card)",
                    color: isActive ? "#f5f5f5" : "var(--text-gray-300)",
                    border: isActive ? "1px solid var(--brand-primary)" : "1px solid rgba(159, 142, 244, 0.18)",
                    transition: "all 0.2s",
                    cursor: "pointer",
                  }}
                >
                  <Icon size={16} />
                  {mod.label}
                </button>
              );
            })}
          </div>
        </FadeInWhenVisible>

        {/* Active Module Card with AnimatePresence */}
        <FadeInWhenVisible delay={0.2} amount={0.2}>
          <div
            className="enterprise-card"
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              backgroundColor: "#0D0A26",
              borderRadius: "16px",
              border: "1px solid rgba(159, 142, 244, 0.18)",
              padding: "44px 36px",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7)",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: customEase }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "40px",
                  alignItems: "center",
                }}
              >
                {/* Left Content */}
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--brand-secondary)",
                      marginBottom: "12px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Capability Suite
                  </div>
                  <h3 style={{ fontSize: "26px", fontWeight: 800, color: "var(--text-white)", marginBottom: "16px" }}>
                    {modules[activeTab].title}
                  </h3>
                  <p style={{ fontSize: "15px", lineHeight: "1.65", color: "var(--text-gray-300)", marginBottom: "28px" }}>
                    {modules[activeTab].description}
                  </p>

                  <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                    <a
                      href="https://biz.flowacord.com"
                      target="_blank"
                      rel="noopener noreferrer"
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
                      Start free trial
                      <ChevronRight size={16} />
                    </a>
                    <GooglePlayButton product="FlowBiz" href={PLAY_STORE_LINKS.flowbiz} />
                  </div>
                </div>

                {/* Right Feature Checklist */}
                <div
                  style={{
                    backgroundColor: "#080617",
                    borderRadius: "14px",
                    border: "1px solid rgba(159, 142, 244, 0.16)",
                    padding: "28px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--brand-light)",
                      fontWeight: 700,
                      marginBottom: "18px",
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {modules[activeTab].features.map((feat, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.08 }}
                        style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}
                      >
                        <span
                          style={{
                            width: "20px",
                            height: "20px",
                            borderRadius: "50%",
                            backgroundColor: "#16133B",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: "2px",
                            border: "1px solid var(--brand-border)",
                            color: "var(--brand-light)",
                            fontSize: "10px",
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {i + 1}
                        </span>
                        <span style={{ fontSize: "14px", lineHeight: "1.5", color: "var(--text-white)" }}>
                          {feat}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p style={{ marginTop: "20px", textAlign: "center", fontSize: "11px", lineHeight: 1.6, color: "var(--text-gray-500)" }}>
            FlowBiz is an independent product and is not made by or affiliated with Tally Solutions.
            Tally, TallyPrime and Tally.ERP 9 are trademarks of their respective owner.
          </p>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
