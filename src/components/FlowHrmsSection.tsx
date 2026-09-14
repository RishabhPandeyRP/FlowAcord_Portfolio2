"use client";

import React from "react";
import { UserCheck, Clock, Wallet, Award, ChevronRight } from "lucide-react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem, AnimatedCounter } from "./MotionWrappers";

export default function FlowHrmsSection() {
  return (
    <section id="flowhrms" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            FLOWHRMS WORKFORCE & PAYROLL
          </div>
          <h2 className="section-title section-title-center">
            People. Processes. Performance.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Engineered specifically for Indian organizations. Manage attendance, payroll,
            statutory compliance, and employee performance without spreadsheets or manual paperwork.
          </p>

          <a
            href="http://hrms.flowacord.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 28px",
              fontSize: "14px",
              fontWeight: 600,
              borderRadius: "10px",
              marginTop: "8px",
            }}
          >
            Launch FlowHRMS
            <ChevronRight size={16} />
          </a>
        </FadeInWhenVisible>

        {/* 4 Feature Cards Grid */}
        <StaggerContainer
          staggerDelay={0.12}
          amount={0.2}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "56px",
          }}
        >
          {[
            {
              icon: Clock,
              tag: "01 — ATTENDANCE & LEAVE",
              title: "Geo-fenced Mobile & Biometric",
              desc: "Accurate mobile check-in for on-field sales teams and biometric sync for factory workers with automated shift rostering.",
            },
            {
              icon: Wallet,
              tag: "02 — STATUTORY PAYROLL",
              title: "1-Click Compliant Payroll",
              desc: "Automated calculations for PF, ESIC, Professional Tax, and TDS with digital payslip delivery directly on WhatsApp and email.",
            },
            {
              icon: UserCheck,
              tag: "03 — ONBOARDING & KYC",
              title: "Paperless Employee Lifecycle",
              desc: "Digital candidate offer letters, Aadhaar/PAN KYC document repository, asset tracking, and verified exit clearance workflows.",
            },
            {
              icon: Award,
              tag: "04 — APPRAISALS & KPIS",
              title: "Transparent Performance",
              desc: "Define quarterly OKRs, conduct 360-degree performance reviews, and link employee incentives directly to actual sales outcomes.",
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={idx}>
                <div
                  className="enterprise-card"
                  style={{
                    padding: "32px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                    height: "100%",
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
                          fontWeight: 700,
                          color: "var(--brand-secondary)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {card.tag}
                      </span>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          backgroundColor: "#16133B",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--brand-light)",
                          border: "1px solid rgba(159, 142, 244, 0.16)",
                        }}
                      >
                        <Icon size={18} />
                      </div>
                    </div>

                    <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--text-white)", marginBottom: "8px" }}>
                      {card.title}
                    </h3>

                    <p style={{ fontSize: "13px", lineHeight: "1.65", color: "var(--text-gray-300)" }}>
                      {card.desc}
                    </p>
                  </div>

                  <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600, color: "var(--brand-light)", display: "flex", alignItems: "center", gap: "8px", letterSpacing: "0.04em" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--accent-green)" }} />
                    <span>AUTOMATED HR WORKFLOW</span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* HR Metric Highlights */}
        <FadeInWhenVisible delay={0.2} amount={0.2}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              border: "1px solid rgba(159, 142, 244, 0.16)",
              borderRadius: "14px",
              backgroundColor: "var(--bg-card)",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.35)",
              overflow: "hidden",
            }}
          >
            {[
              { tag: "PAYROLL", customValue: <span>1-Click</span>, label: "Salary & Payslip Generation" },
              { tag: "COMPLIANCE", customValue: <AnimatedCounter to={100} suffix="%" duration={1.8} />, label: "PF, ESIC & PT Filing Accuracy" },
              { tag: "TIME SAVED", customValue: <AnimatedCounter to={85} suffix="%" duration={1.8} />, label: "Reduction in HR Paperwork" },
              { tag: "ADOPTION", customValue: <span>&lt; 3 Days</span>, label: "Average Setup & Rollout Time" },
            ].map((stat, idx) => (
              <div
                key={idx}
                style={{
                  padding: "24px 20px",
                  borderRight: idx < 3 ? "1px solid rgba(159, 142, 244, 0.12)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--brand-secondary)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {stat.tag}
                </div>
                <div
                  style={{
                    fontSize: "30px",
                    fontWeight: 800,
                    color: "var(--text-white)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {stat.customValue}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--text-gray-400)",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
