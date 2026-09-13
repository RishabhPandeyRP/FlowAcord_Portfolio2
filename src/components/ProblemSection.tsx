"use client";

import React, { useState } from "react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";
import FlowacordLogo from "./FlowacordLogo";
import {
  Database,
  MessageSquare,
  FileSpreadsheet,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ArrowRightLeft,
  Clock,
} from "lucide-react";

export default function ProblemSection() {
  const [isUnified, setIsUnified] = useState(false);

  return (
    <section id="problem" style={{ padding: "110px 0 90px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Section Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            <span>01</span>
            <span style={{ opacity: 0.5 }}>—</span>
            <span>THE REALITY</span>
          </div>
          <h2 className="section-title section-title-center">
            Your business has software.<br />
            But is your business truly connected?
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Most businesses run on Tally for accounts, spreadsheets for inventory, and WhatsApp for sales.
            Yet none of them communicate with each other, creating costly operational silos and leadership blind spots.
          </p>
        </FadeInWhenVisible>

        {/* 2-Column Layout: Systems Architecture Diagram on Left, 4 Enterprise Cards on Right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "54px",
            alignItems: "center",
          }}
        >
          {/* Left: Real-World Systems Architecture & Operational Matrix */}
          <FadeInWhenVisible direction="right" distance={40} amount={0.25}>
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "520px",
                margin: "0 auto",
                backgroundColor: "#0B091E",
                border: "1px solid rgba(159, 142, 244, 0.2)",
                borderRadius: "20px",
                padding: "22px 20px",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(113, 102, 243, 0.08)",
                overflow: "hidden",
              }}
            >
              {/* Card Window Top Header & Live Toggle */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: "16px",
                  marginBottom: "18px",
                  borderBottom: "1px solid rgba(159, 142, 244, 0.12)",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ display: "flex", gap: "5px" }}>
                    <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "rgba(255, 95, 87, 0.85)" }} />
                    <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "rgba(254, 188, 46, 0.85)" }} />
                    <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "rgba(40, 200, 64, 0.85)" }} />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "var(--text-gray-400)",
                      letterSpacing: "0.04em",
                      marginLeft: "4px",
                    }}
                  >
                    SYSTEM TOPOLOGY // {isUnified ? "CONNECTED" : "ISOLATED"}
                  </span>
                </div>

                {/* Interactive State Toggle */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "rgba(7, 6, 20, 0.8)",
                    borderRadius: "9999px",
                    padding: "3px",
                    border: "1px solid rgba(159, 142, 244, 0.22)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setIsUnified(false)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "9999px",
                      fontSize: "11px",
                      fontWeight: 600,
                      fontFamily: "var(--font-sans)",
                      color: !isUnified ? "#FFAA33" : "var(--text-gray-400)",
                      backgroundColor: !isUnified ? "rgba(255, 170, 51, 0.16)" : "transparent",
                      border: !isUnified ? "1px solid rgba(255, 170, 51, 0.35)" : "1px solid transparent",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    Fragmented Reality
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsUnified(true)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "9999px",
                      fontSize: "11px",
                      fontWeight: 600,
                      fontFamily: "var(--font-sans)",
                      color: isUnified ? "#00FF88" : "var(--text-gray-400)",
                      backgroundColor: isUnified ? "rgba(0, 255, 136, 0.16)" : "transparent",
                      border: isUnified ? "1px solid rgba(0, 255, 136, 0.4)" : "1px solid transparent",
                      boxShadow: isUnified ? "0 0 12px rgba(0, 255, 136, 0.25)" : "none",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    Flowacord Unified
                  </button>
                </div>
              </div>

              {/* 4 Application Nodes Matrix with Central Hub */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {/* Top Row Nodes: TallyPrime & WhatsApp */}
                <div className="topology-cards-grid">
                  {/* Node 1: TallyPrime */}
                  <div
                    style={{
                      backgroundColor: "rgba(7, 6, 20, 0.7)",
                      border: isUnified ? "1px solid rgba(0, 255, 136, 0.28)" : "1px solid rgba(255, 170, 51, 0.25)",
                      borderRadius: "12px",
                      padding: "14px",
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      boxShadow: isUnified ? "0 4px 18px rgba(0, 255, 136, 0.08)" : "0 4px 16px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "28px", height: "28px", borderRadius: "6px", backgroundColor: "rgba(59, 130, 246, 0.16)", border: "1px solid rgba(59, 130, 246, 0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Database size={14} color="#60A5FA" />
                        </div>
                        <div>
                          <div style={{ fontSize: "12px", fontWeight: 700, color: "#FFFFFF" }}>TallyPrime</div>
                          <div style={{ fontSize: "10px", color: "var(--text-gray-400)" }}>Financial Ledger</div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: "9px",
                          fontFamily: "var(--font-mono)",
                          fontWeight: 700,
                          padding: "2px 7px",
                          borderRadius: "4px",
                          backgroundColor: isUnified ? "rgba(0, 255, 136, 0.14)" : "rgba(255, 170, 51, 0.14)",
                          color: isUnified ? "#00FF88" : "#FFAA33",
                          border: isUnified ? "1px solid rgba(0, 255, 136, 0.3)" : "1px solid rgba(255, 170, 51, 0.3)",
                        }}
                      >
                        {isUnified ? "2-WAY SYNC" : "PC-01 LOCKED"}
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", color: isUnified ? "var(--text-gray-100)" : "var(--text-gray-400)", lineHeight: "1.4" }}>
                      {isUnified ? "✓ Auto-generates sales & tax vouchers" : "⚠ Ledger numbers isolated on back-office PC"}
                    </div>
                  </div>

                  {/* Node 2: WhatsApp */}
                  <div
                    style={{
                      backgroundColor: "rgba(7, 6, 20, 0.7)",
                      border: isUnified ? "1px solid rgba(0, 255, 136, 0.28)" : "1px solid rgba(255, 170, 51, 0.25)",
                      borderRadius: "12px",
                      padding: "14px",
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      boxShadow: isUnified ? "0 4px 18px rgba(0, 255, 136, 0.08)" : "0 4px 16px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "28px", height: "28px", borderRadius: "6px", backgroundColor: "rgba(37, 211, 102, 0.16)", border: "1px solid rgba(37, 211, 102, 0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <MessageSquare size={14} color="#25D366" />
                        </div>
                        <div>
                          <div style={{ fontSize: "12px", fontWeight: 700, color: "#FFFFFF" }}>WhatsApp</div>
                          <div style={{ fontSize: "10px", color: "var(--text-gray-400)" }}>Sales & Orders</div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: "9px",
                          fontFamily: "var(--font-mono)",
                          fontWeight: 700,
                          padding: "2px 7px",
                          borderRadius: "4px",
                          backgroundColor: isUnified ? "rgba(0, 255, 136, 0.14)" : "rgba(255, 170, 51, 0.14)",
                          color: isUnified ? "#00FF88" : "#FFAA33",
                          border: isUnified ? "1px solid rgba(0, 255, 136, 0.3)" : "1px solid rgba(255, 170, 51, 0.3)",
                        }}
                      >
                        {isUnified ? "AUTOMATED" : "UNRECORDED"}
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", color: isUnified ? "var(--text-gray-100)" : "var(--text-gray-400)", lineHeight: "1.4" }}>
                      {isUnified ? "✓ Dispatches PDF invoices & UPI payment links" : "⚠ Customer orders trapped in personal chats"}
                    </div>
                  </div>
                </div>

                {/* Center Connection Engine / Bottleneck Bridge */}
                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: "14px",
                    backgroundColor: isUnified ? "rgba(113, 102, 243, 0.14)" : "rgba(255, 170, 51, 0.08)",
                    border: isUnified ? "1px solid rgba(206, 180, 245, 0.4)" : "1px dashed rgba(255, 170, 51, 0.35)",
                    boxShadow: isUnified ? "0 4px 24px rgba(113, 102, 243, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.2)" : "none",
                    transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "14px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        backgroundColor: isUnified ? "var(--brand-primary)" : "#1E1810",
                        border: isUnified ? "1.5px solid rgba(206, 180, 245, 0.6)" : "1px solid rgba(255, 170, 51, 0.4)",
                        boxShadow: isUnified ? "0 0 18px rgba(113, 102, 243, 0.65)" : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.3s",
                      }}
                    >
                      {isUnified ? (
                        <Zap size={19} color="#FFFFFF" />
                      ) : (
                        <AlertTriangle size={18} color="#FFAA33" />
                      )}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: isUnified ? "#FFFFFF" : "#FFAA33",
                          letterSpacing: "0.02em",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        {isUnified ? "FLOWACORD UNIFIED ENGINE" : "MANUAL DATA BOTTLENECK"}
                        <span
                          style={{
                            fontSize: "9px",
                            padding: "1px 6px",
                            borderRadius: "4px",
                            backgroundColor: isUnified ? "rgba(0, 255, 136, 0.2)" : "rgba(255, 170, 51, 0.2)",
                            color: isUnified ? "#00FF88" : "#FFAA33",
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {isUnified ? "LIVE FLOW" : "NO SYNC"}
                        </span>
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--text-gray-300)", marginTop: "3px", lineHeight: "1.4" }}>
                        {isUnified
                          ? "Harmonizing Tally, WhatsApp, stock & billing into a single connected flow."
                          : "Zero automated communication between tools. Teams manually re-type numbers."}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      backgroundColor: isUnified ? "rgba(113, 102, 243, 0.25)" : "rgba(255, 170, 51, 0.12)",
                      color: isUnified ? "var(--brand-light)" : "#FFAA33",
                    }}
                  >
                    <ArrowRightLeft size={15} />
                  </div>
                </div>

                {/* Bottom Row Nodes: Spreadsheets & Physical Paper */}
                <div className="topology-cards-grid">
                  {/* Node 3: Spreadsheets */}
                  <div
                    style={{
                      backgroundColor: "rgba(7, 6, 20, 0.7)",
                      border: isUnified ? "1px solid rgba(0, 255, 136, 0.28)" : "1px solid rgba(255, 170, 51, 0.25)",
                      borderRadius: "12px",
                      padding: "14px",
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      boxShadow: isUnified ? "0 4px 18px rgba(0, 255, 136, 0.08)" : "0 4px 16px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "28px", height: "28px", borderRadius: "6px", backgroundColor: "rgba(16, 185, 129, 0.16)", border: "1px solid rgba(16, 185, 129, 0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <FileSpreadsheet size={14} color="#34D399" />
                        </div>
                        <div>
                          <div style={{ fontSize: "12px", fontWeight: 700, color: "#FFFFFF" }}>Excel Sheets</div>
                          <div style={{ fontSize: "10px", color: "var(--text-gray-400)" }}>Inventory & Ops</div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: "9px",
                          fontFamily: "var(--font-mono)",
                          fontWeight: 700,
                          padding: "2px 7px",
                          borderRadius: "4px",
                          backgroundColor: isUnified ? "rgba(0, 255, 136, 0.14)" : "rgba(255, 170, 51, 0.14)",
                          color: isUnified ? "#00FF88" : "#FFAA33",
                          border: isUnified ? "1px solid rgba(0, 255, 136, 0.3)" : "1px solid rgba(255, 170, 51, 0.3)",
                        }}
                      >
                        {isUnified ? "AUTO-SYNCED" : "VERSION LAG"}
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", color: isUnified ? "var(--text-gray-100)" : "var(--text-gray-400)", lineHeight: "1.4" }}>
                      {isUnified ? "✓ Real-time stock counts updated upon dispatch" : "⚠ Conflicting versions (v3_final_edit.xlsx)"}
                    </div>
                  </div>

                  {/* Node 4: Paperwork */}
                  <div
                    style={{
                      backgroundColor: "rgba(7, 6, 20, 0.7)",
                      border: isUnified ? "1px solid rgba(0, 255, 136, 0.28)" : "1px solid rgba(255, 170, 51, 0.25)",
                      borderRadius: "12px",
                      padding: "14px",
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      boxShadow: isUnified ? "0 4px 18px rgba(0, 255, 136, 0.08)" : "0 4px 16px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "28px", height: "28px", borderRadius: "6px", backgroundColor: "rgba(168, 85, 247, 0.16)", border: "1px solid rgba(168, 85, 247, 0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <FileText size={14} color="#C084FC" />
                        </div>
                        <div>
                          <div style={{ fontSize: "12px", fontWeight: 700, color: "#FFFFFF" }}>Physical Paper</div>
                          <div style={{ fontSize: "10px", color: "var(--text-gray-400)" }}>Challans & Slips</div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: "9px",
                          fontFamily: "var(--font-mono)",
                          fontWeight: 700,
                          padding: "2px 7px",
                          borderRadius: "4px",
                          backgroundColor: isUnified ? "rgba(0, 255, 136, 0.14)" : "rgba(255, 170, 51, 0.14)",
                          color: isUnified ? "#00FF88" : "#FFAA33",
                          border: isUnified ? "1px solid rgba(0, 255, 136, 0.3)" : "1px solid rgba(255, 170, 51, 0.3)",
                        }}
                      >
                        {isUnified ? "DIGITIZED" : "MANUAL DESK"}
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", color: isUnified ? "var(--text-gray-100)" : "var(--text-gray-400)", lineHeight: "1.4" }}>
                      {isUnified ? "✓ Digital signoffs, instant receipts & audit trail" : "⚠ Physical receipts waiting for manual re-entry"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Telemetry Status Bar */}
              <div
                style={{
                  marginTop: "16px",
                  paddingTop: "14px",
                  borderTop: "1px solid rgba(159, 142, 244, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: isUnified ? "#00FF88" : "#FFAA33" }}>
                  {isUnified ? (
                    <CheckCircle2 size={14} color="#00FF88" />
                  ) : (
                    <AlertTriangle size={14} color="#FFAA33" />
                  )}
                  <span>
                    {isUnified
                      ? "FLOW STATUS: 100% UNIFIED DATA PIPELINE"
                      : "FLOW STATUS: 4 CRITICAL BOTTLENECK SILOS"}
                  </span>
                </div>
                <span style={{ color: "var(--text-gray-400)" }}>
                  {isUnified ? "Zero ERP Replacement" : "18 hrs/week lost in re-entry"}
                </span>
              </div>
            </div>
          </FadeInWhenVisible>

          {/* Right: 4 Modern Enterprise Problem Cards */}
          <StaggerContainer
            staggerDelay={0.12}
            amount={0.2}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {[
              {
                code: "01",
                category: "FINANCIAL ISOLATION",
                title: "Siloed Tally Accounts",
                desc: "Accounting numbers stay locked on one back-office PC. Frontline sales and dispatch teams cannot verify customer balances before shipping.",
                icon: Database,
              },
              {
                code: "02",
                category: "COMMUNICATION SILO",
                title: "Unorganized WhatsApp",
                desc: "Customer inquiries, orders, and payment screenshots remain scattered across employee personal chats with zero centralized company visibility.",
                icon: MessageSquare,
              },
              {
                code: "03",
                category: "PROCESS DUPLICATION",
                title: "Spreadsheet Duplication",
                desc: "Teams spend hours manually re-entering sales orders, invoices, and stock movements between spreadsheets, causing recurring billing errors.",
                icon: FileSpreadsheet,
              },
              {
                code: "04",
                category: "RECONCILIATION LAG",
                title: "Delayed MIS & Blindspots",
                desc: "Business owners wait days or weeks for end-of-month reconciliations instead of having immediate, real-time operational clarity.",
                icon: Clock,
              },
            ].map((card, i) => {
              const CardIcon = card.icon;
              return (
                <StaggerItem key={i}>
                  <div
                    className="enterprise-card"
                    style={{
                      padding: "26px 24px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: "100%",
                    }}
                  >
                    <div>
                      {/* Clean Category Bar with Lucide Icon */}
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
                            fontSize: "11px",
                            fontWeight: 600,
                            color: "var(--brand-secondary)",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {card.code} — {card.category}
                        </span>
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            backgroundColor: "rgba(113, 102, 243, 0.12)",
                            border: "1px solid rgba(206, 180, 245, 0.22)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "var(--brand-light)",
                          }}
                        >
                          <CardIcon size={16} strokeWidth={2.2} />
                        </div>
                      </div>

                      <h3
                        style={{
                          fontSize: "17px",
                          fontWeight: 700,
                          color: "var(--text-white)",
                          marginBottom: "10px",
                          lineHeight: 1.35,
                        }}
                      >
                        {card.title}
                      </h3>

                      <p
                        style={{
                          fontSize: "13px",
                          lineHeight: "1.65",
                          color: "var(--text-gray-300)",
                        }}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
