"use client";

import React from "react";
import { Layers, Database, Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";
import { FadeInWhenVisible, ScaleUpWhenVisible, customEase } from "./MotionWrappers";

export default function ArchitectureSection() {
  return (
    <section id="architecture" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            <span>02</span>
            <span style={{ opacity: 0.5 }}>—</span>
            <span>SYSTEM ARCHITECTURE</span>
          </div>
          <h2 className="section-title section-title-center">
            Don&apos;t replace everything.<br />
            Connect everything.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            The strategic differentiator is not &ldquo;replace your ERP.&rdquo; It is: connect, extend,
            automate, and customize. Technology should adapt to your business — not the other way around.
          </p>
        </FadeInWhenVisible>

        {/* Architecture Schematic Box */}
        <ScaleUpWhenVisible amount={0.2} initialScale={0.96}>
          <div
            style={{
              position: "relative",
              maxWidth: "1040px",
              margin: "0 auto",
              backgroundColor: "var(--bg-card-subtle)",
              borderRadius: "18px",
              border: "1px solid rgba(159, 142, 244, 0.18)",
              padding: "clamp(36px, 6vw, 54px) clamp(16px, 4vw, 36px)",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
            }}
          >
            {/* Machine Boundary Label */}
            <div
              style={{
                position: "absolute",
                top: "-12px",
                left: "28px",
                backgroundColor: "var(--bg-black)",
                padding: "3px 14px",
                border: "1px solid rgba(159, 142, 244, 0.25)",
                borderRadius: "6px",
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.06em",
                color: "var(--brand-light)",
                fontWeight: 600,
              }}
            >
              CONNECTED ENTERPRISE ARCHITECTURE
            </div>

            {/* Top Verification Pill */}
            <div
              style={{
                position: "absolute",
                top: "-18px",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "#131030",
                border: "1px solid rgba(159, 142, 244, 0.28)",
                borderRadius: "9999px",
                padding: "5px 16px",
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(9px, 2.2vw, 11px)",
                color: "var(--brand-light)",
                fontWeight: 600,
                boxShadow: "0 4px 14px rgba(113, 102, 243, 0.2)",
                maxWidth: "94%",
                width: "max-content",
                textAlign: "center",
              }}
            >
              <Check size={12} strokeWidth={3} color="var(--accent-green)" style={{ flexShrink: 0 }} />
              ZERO ERP REPLACEMENT RISK — PRESERVE WHAT WORKS
            </div>

            {/* Diagram Center Grid: 3 Nodes */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "32px",
                alignItems: "center",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Box 1: Existing Systems */}
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: 0.1, ease: customEase }}
                className="enterprise-card"
                style={{
                  padding: "28px 20px",
                  textAlign: "center",
                  borderRadius: "14px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: "#17143D",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px auto",
                    border: "1px solid var(--border-light)",
                    color: "var(--brand-light)",
                  }}
                >
                  <Database size={24} />
                </div>

                <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600, color: "var(--text-gray-400)", marginBottom: "6px", letterSpacing: "0.06em" }}>
                  ESTABLISHED FOUNDATION
                </div>
                <h4 style={{ fontSize: "17px", fontWeight: 700, color: "var(--text-white)", marginBottom: "8px" }}>
                  Existing Systems
                </h4>
                <p style={{ fontSize: "12px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                  Tally Prime, WhatsApp Business, Legacy Spreadsheets & Databases
                </p>
              </motion.div>

              {/* Box 2: Flowacord Intelligent Layer (Center) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.25, ease: customEase }}
                className="enterprise-card"
                style={{
                  backgroundColor: "#120F2F",
                  border: "1px solid var(--brand-primary)",
                  padding: "34px 24px",
                  textAlign: "center",
                  borderRadius: "14px",
                  boxShadow: "0 0 36px rgba(113, 102, 243, 0.25)",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: "rgba(113, 102, 243, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px auto",
                    border: "1px solid var(--brand-primary)",
                    color: "var(--brand-light)",
                    boxShadow: "0 0 16px rgba(113, 102, 243, 0.35)",
                  }}
                >
                  <Layers size={24} />
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "14px" }}>
                  <span className="status-dot-green" />
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.04em" }}>
                    INTELLIGENT SYNC ACTIVE
                  </span>
                </div>

                <h4 style={{ fontSize: "19px", fontWeight: 800, color: "var(--text-white)", marginBottom: "8px" }}>
                  FLOWACORD LAYER
                </h4>
                <p style={{ fontSize: "12px", color: "var(--text-gray-300)", marginBottom: "16px", lineHeight: "1.55" }}>
                  Bi-directional sync, unified data model & workflow orchestration
                </p>

                <div
                  style={{
                    backgroundColor: "#070614",
                    padding: "12px 14px",
                    borderRadius: "8px",
                    border: "1px solid var(--border-light)",
                    fontSize: "11px",
                    color: "var(--text-gray-300)",
                    textAlign: "left",
                    lineHeight: "1.6",
                  }}
                >
                  <div>• Bi-directional Tally Connector</div>
                  <div>• Automated WhatsApp Dispatch</div>
                  <div>• Role-based Access Control</div>
                </div>
              </motion.div>

              {/* Box 3: Connected Capabilities */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: 0.4, ease: customEase }}
                className="enterprise-card"
                style={{
                  padding: "28px 20px",
                  textAlign: "center",
                  borderRadius: "14px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: "#17143D",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px auto",
                    border: "1px solid var(--border-light)",
                    color: "var(--brand-light)",
                  }}
                >
                  <Sparkles size={24} />
                </div>

                <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600, color: "var(--text-gray-400)", marginBottom: "6px", letterSpacing: "0.06em" }}>
                  UNIFIED EXECUTION
                </div>
                <h4 style={{ fontSize: "17px", fontWeight: 700, color: "var(--text-white)", marginBottom: "8px" }}>
                  New Capabilities
                </h4>
                <p style={{ fontSize: "12px", lineHeight: "1.6", color: "var(--text-gray-300)" }}>
                  FlowBiz for your Tally books, FlowHRMS for your people, and AI answers from live data
                </p>
              </motion.div>
            </div>

            {/* Bottom Verification Pill */}
            <div
              style={{
                position: "absolute",
                bottom: "-18px",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "#131030",
                border: "1px solid rgba(159, 142, 244, 0.28)",
                borderRadius: "9999px",
                padding: "5px 16px",
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(9px, 2.2vw, 11px)",
                color: "var(--brand-light)",
                fontWeight: 600,
                boxShadow: "0 4px 14px rgba(113, 102, 243, 0.2)",
                maxWidth: "94%",
                width: "max-content",
                textAlign: "center",
              }}
            >
              <Check size={12} strokeWidth={3} color="var(--accent-green)" style={{ flexShrink: 0 }} />
              ADAPT TO YOUR BUSINESS — NOT THE OTHER WAY AROUND
            </div>
          </div>
        </ScaleUpWhenVisible>
      </div>
    </section>
  );
}
