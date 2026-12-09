"use client";

import React from "react";
import { Clock, CheckCheck, Route, Wallet, ArrowUpRight } from "lucide-react";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";
import { FadeInWhenVisible, StaggerContainer, StaggerItem, AnimatedCounter } from "./MotionWrappers";

export default function FlowHrmsSection() {
  return (
    <section id="flowhrms" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            FLOWHRMS: PHONE-FIRST HR
          </div>
          <h2 className="section-title section-title-center">
            People. Processes. Performance.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FlowHRMS replaces registers, WhatsApp follow-ups and spreadsheets with one phone-first system.
            Staff check in, apply for leave, log field visits and finish tasks with proof. Managers approve from one screen.
          </p>
        </FadeInWhenVisible>

        {/* 4 Feature Cards Grid */}
        <StaggerContainer
          staggerDelay={0.12}
          amount={0.2}
          className="hrms-cards-grid"
          style={{ marginBottom: "56px" }}
        >
          {[
            {
              icon: Clock,
              tag: "01 — ATTENDANCE",
              title: "Check in from the phone",
              desc: "One-tap check-in inside each work location's map area. Outside it, staff give a reason and the manager decides. Time comes from the server, and check-ins save offline.",
            },
            {
              icon: CheckCheck,
              tag: "02 — LEAVE & OVERTIME",
              title: "Approvals in one tap",
              desc: "The approver marks each leave Paid or Unpaid, so there are no balance sheets to keep. Overtime counts only when a manager approves the minutes.",
            },
            {
              icon: Route,
              tag: "03 — FIELD VISITS & TASKS",
              title: "Proof of work, built in",
              desc: "Going out, Reached a place, Back at office, with road distance and travel allowance worked out per km. Tasks can require a photo taken in the app.",
            },
            {
              icon: Wallet,
              tag: "04 — PAYROLL INPUTS",
              title: "Payroll from real attendance",
              desc: "Payable days come from approved attendance, leave and late marks. The run locks once approved, after an accountant sign-off. Statutory rates are set by your accountant.",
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
              { tag: "MODULES", customValue: <AnimatedCounter to={10} duration={1.4} />, label: "Switch on only the ones you need" },
              { tag: "ROLLOUT", customValue: <span>Same day</span>, label: "Add locations, upload staff, start on phones" },
              { tag: "BULK UPLOAD", customValue: <AnimatedCounter to={500} duration={1.8} />, label: "Staff per Excel sheet" },
              { tag: "FREE TRIAL", customValue: <AnimatedCounter to={30} suffix=" days" duration={1.4} />, label: "Self sign-up at hrms.flowacord.com" },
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

        {/* Get started: free trial and Android app */}
        <FadeInWhenVisible delay={0.25} amount={0.3}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
            <a
              href="https://hrms.flowacord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: "13px 24px", borderRadius: "9999px", fontSize: "14px" }}
            >
              Start 30-day free trial
              <ArrowUpRight size={16} />
            </a>
            <GooglePlayButton product="FlowHRMS" href={PLAY_STORE_LINKS.flowhrms} />
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
