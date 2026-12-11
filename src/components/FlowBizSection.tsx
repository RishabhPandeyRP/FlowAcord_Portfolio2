"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible, customEase } from "./MotionWrappers";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";

const modules = [
  {
    id: "sync",
    label: "Tally sync",
    title: "Sync that runs by itself",
    description: "FlowBiz keeps up with Tally in the background while your team works in Tally as usual.",
    features: [
      "Ledgers, stock items and every voucher sync on their own",
      "Only changes are sent, not the whole company each time",
      "Several Tally computers can share the same books. If one goes off, another takes over",
      "Your books stay online when the Tally computer is off",
    ],
  },
  {
    id: "reports",
    label: "Reports",
    title: "Reports that match Tally",
    description:
      "Trial Balance, P&L, Balance Sheet, Stock Summary, Day Book, Sales, Purchase and GST summary for any period. Tap a total to see the vouchers behind it.",
    features: [
      "Who owes you and whom you owe, bill by bill, with ageing and due dates",
      "Party statements with the opening balance, to share or print as a PDF",
      "A health check of the business and a “Pay these by” list",
    ],
  },
  {
    id: "reminders",
    label: "Reminders",
    title: "Payment reminders on your schedule",
    description: "FlowBiz reminds customers who owe you on WhatsApp and email, so nobody has to chase payments by hand.",
    features: [
      "Send daily, weekly, monthly, on set dates or every few days",
      "Set a minimum number of days overdue and a minimum amount. Sundays and holidays are skipped",
      "The tone goes from friendly to firm to final, and every reminder has a payment link",
      "A morning summary of the day’s collections",
    ],
  },
  {
    id: "entries",
    label: "Entries & checks",
    title: "Entries posted to Tally and checked",
    description:
      "Record sales, receipts and payments on the web or your phone. FlowBiz posts each one into Tally, reads it back and confirms it is there.",
    features: [
      "Posted and checked, usually in about 3 seconds",
      "A mistake, such as a ledger that does not exist, is shown straight away",
      "Upload a bank or supplier statement (PDF or Excel) to see every line that does not match your books",
      "\u201cCheck books with Tally\u201d compares voucher counts by month and type",
    ],
  },
  {
    id: "ai",
    label: "AI & Connect",
    title: "Ask questions, and give customers their own app",
    description: "Type or speak a question and get the answer from your own books.",
    features: [
      "Ask who owes the most, this month’s sales or cash in hand",
      "FlowBiz AI prepares entries and reminders, but a person confirms before anything is posted",
      "Other AI assistants, such as Claude, can read your books if you allow it",
      "FlowBiz Connect (paid add-on): your customers see their bills and ledger live and order from your price list",
    ],
  },
];

export default function FlowBizSection() {
  const [activeTab, setActiveTab] = useState(0);
  const active = modules[activeTab];

  return (
    <section id="flowbiz" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(32px, 5vw, 48px)" }}>
          <div
            className="tag-badge tag-badge-center"
            style={{ textTransform: "none", letterSpacing: "0.02em", fontSize: "13px" }}
          >
            FlowBiz
          </div>
          <h2 className="section-title section-title-center">See your business without opening Tally</h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Reports, outstanding bills, cash and bank, on the web and on your phone. Entries you record in
            FlowBiz go back into Tally.
          </p>
        </FadeInWhenVisible>

        <FadeInWhenVisible amount={0.15}>
          {/* Feature switcher: wraps onto more rows on narrow screens instead of scrolling sideways */}
          <div
            role="group"
            aria-label="FlowBiz features"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "24px",
            }}
          >
            {modules.map((mod, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="flowbiz-panel"
                  onClick={() => setActiveTab(idx)}
                  style={{
                    minHeight: "44px",
                    maxWidth: "100%",
                    padding: "10px 18px",
                    borderRadius: "9999px",
                    fontSize: "14px",
                    fontWeight: 600,
                    lineHeight: 1.2,
                    fontFamily: "var(--font-sans)",
                    backgroundColor: isActive ? "var(--brand-primary)" : "var(--bg-card)",
                    color: isActive ? "#f5f5f5" : "var(--text-gray-300)",
                    border: isActive ? "1px solid var(--brand-primary)" : "1px solid rgba(159, 142, 244, 0.18)",
                    transition: "background-color 0.2s, color 0.2s, border-color 0.2s",
                    cursor: "pointer",
                  }}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>

          <div
            id="flowbiz-panel"
            className="enterprise-card"
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              backgroundColor: "#0D0A26",
              borderRadius: "16px",
              border: "1px solid rgba(159, 142, 244, 0.18)",
              padding: "clamp(20px, 4vw, 44px) clamp(16px, 4vw, 40px)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7)",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: customEase }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
                  gap: "clamp(20px, 4vw, 40px)",
                  alignItems: "center",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <h3
                    style={{
                      fontSize: "clamp(21px, 2.6vw, 26px)",
                      fontWeight: 800,
                      lineHeight: 1.25,
                      color: "var(--text-white)",
                      marginBottom: "14px",
                    }}
                  >
                    {active.title}
                  </h3>
                  <p style={{ fontSize: "15px", lineHeight: 1.65, color: "var(--text-gray-300)" }}>{active.description}</p>
                </div>

                <ul
                  role="list"
                  style={{
                    minWidth: 0,
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    backgroundColor: "#080617",
                    borderRadius: "14px",
                    border: "1px solid rgba(159, 142, 244, 0.16)",
                    padding: "clamp(16px, 3vw, 28px)",
                  }}
                >
                  {active.features.map((feat) => (
                    <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "var(--brand-secondary)",
                          flexShrink: 0,
                          marginTop: "8px",
                        }}
                      />
                      <span style={{ minWidth: 0, fontSize: "14px", lineHeight: 1.55, color: "var(--text-white)" }}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "28px",
            }}
          >
            <a
              href="https://biz.flowacord.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start free trial of FlowBiz (opens in a new tab)"
              className="btn-primary"
              style={{ minHeight: "44px", padding: "12px 24px", borderRadius: "9999px", fontSize: "14px" }}
            >
              Start free trial
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <GooglePlayButton product="FlowBiz" href={PLAY_STORE_LINKS.flowbiz} />
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
