"use client";

import React, { useState } from "react";
import { Users, MessageSquare, CheckSquare, FileText, BarChart3, Bot, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible, customEase } from "./MotionWrappers";

export default function FlowBizSection() {
  const [activeTab, setActiveTab] = useState(0);

  const modules = [
    {
      id: "crm",
      label: "CRM & Sales",
      icon: Users,
      title: "Complete Pipeline & Lead Intelligence",
      description: "Manage leads, track field sales representatives, generate instant quotations, and forecast revenue with live closing probabilities.",
      features: [
        "Multi-stage deal pipelines customized for your sales cycle",
        "Field sales geo-tracking and automated visit logs",
        "Instant PDF quotation generation with customer discount limits",
        "Lead attribution across WhatsApp, web, IndiaMART, and referrals",
      ],
    },
    {
      id: "whatsapp",
      label: "WhatsApp & Email",
      icon: MessageSquare,
      title: "Omnichannel Automated Communication",
      description: "Trigger transactional WhatsApp updates, payment reminders, order confirmations, and dispatch alerts directly to your customers.",
      features: [
        "Automated WhatsApp order updates & payment links",
        "Multi-agent shared team inbox with role assignments",
        "Rich media catalog sharing and dynamic price quotes",
        "Bulk broadcast campaigns with template approvals",
      ],
    },
    {
      id: "workflows",
      label: "Tasks & Approvals",
      icon: CheckSquare,
      title: "Frictionless Internal Operations",
      description: "Replace verbal instructions and WhatsApp groups with structured tasks, multi-tier purchase approvals, and credit authorizations.",
      features: [
        "Multi-level approval chains for special pricing & credit extensions",
        "Purchase Order verification before dispatch execution",
        "SLA monitoring with escalation alerts for pending approvals",
        "Automated recurring task assignments for operations teams",
      ],
    },
    {
      id: "documents",
      label: "Documents & Invoicing",
      icon: FileText,
      title: "Automated Document Workflows",
      description: "Centralize pro-forma invoices, delivery challans, GST e-way bills, and vendor purchase agreements in one verified repository.",
      features: [
        "1-click GST pro-forma invoice and delivery challan generation",
        "Secure cloud repository for purchase orders and vendor agreements",
        "Automated digital signing and customer acknowledgment capture",
        "Seamless export into supported Tally and ERP accounting ledgers",
      ],
    },
    {
      id: "ai",
      label: "AI & Dashboards",
      icon: Bot,
      title: "Intelligent Operational Insights",
      description: "Empower business owners with real-time dashboards, automated daily summaries, and predictive inventory warnings.",
      features: [
        "Executive cash flow runway & collection projections",
        "AI-driven customer churn warnings and re-order triggers",
        "Automated daily 8:00 PM WhatsApp executive digest",
        "Cross-department performance heatmaps and KPI dashboards",
      ],
    },
  ];

  return (
    <section id="flowbiz" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            FLOWBIZ OPERATIONS & CRM
          </div>
          <h2 className="section-title section-title-center">
            Your business. Connected.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FlowBiz acts as an intelligent layer connecting sales, customers, WhatsApp automation,
            and operational workflows into unified clarity.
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

                  <a
                    href="http://biz.flowacord.com/"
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
                    Launch FlowBiz
                    <ChevronRight size={16} />
                  </a>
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
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
