"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

const cards = [
  {
    title: "Check in from the phone",
    desc: "Staff check in inside each work location’s map area. Outside it, they give a reason and the manager decides. The time comes from the server, not the phone’s clock, and check-ins also work offline.",
  },
  {
    title: "Leave and overtime",
    desc: "The approver marks each leave Paid or Unpaid. Overtime counts only when a manager approves it.",
  },
  {
    title: "Field visits and tasks",
    desc: "Staff tap “Going out”, “Reached a place” and “Back at office”. Road distance and travel allowance per km are worked out for you. A task can require a photo taken in the app.",
  },
  {
    title: "Payroll from approved attendance",
    desc: "Payable days come from approved attendance, leave and late marks. Your accountant sets the statutory rates, and the payroll run locks once they sign off.",
  },
];

export default function FlowHrmsSection() {
  return (
    <section id="flowhrms" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(36px, 6vw, 56px)" }}>
          <div
            className="tag-badge tag-badge-center"
            style={{ textTransform: "none", letterSpacing: "0.02em", fontSize: "13px" }}
          >
            FlowHRMS
          </div>
          <h2 className="section-title section-title-center">From check-in to payroll, on the phone</h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FlowHRMS replaces registers, WhatsApp follow-ups and spreadsheets. Staff check in, apply for leave,
            log field visits and finish tasks on their phones. Managers approve from one screen.
          </p>
        </FadeInWhenVisible>

        <StaggerContainer staggerDelay={0.08} amount={0.15} className="hrms-cards-grid" style={{ marginBottom: "24px" }}>
          {cards.map((card) => (
            <StaggerItem key={card.title} style={{ minWidth: 0 }}>
              <div
                className="enterprise-card"
                style={{
                  height: "100%",
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3 style={{ fontSize: "19px", fontWeight: 700, lineHeight: 1.3, color: "var(--text-white)" }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--text-gray-300)" }}>{card.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeInWhenVisible amount={0.2}>
          <div
            style={{
              padding: "clamp(18px, 3vw, 24px) clamp(16px, 3vw, 32px)",
              backgroundColor: "var(--bg-card-subtle)",
              borderRadius: "14px",
              border: "1px solid rgba(159, 142, 244, 0.16)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px 24px",
            }}
          >
            <p style={{ flex: "1 1 260px", minWidth: 0, fontSize: "15px", lineHeight: 1.6, color: "var(--text-gray-100)" }}>
              Switch on only the modules you need. Add your locations and staff, and your team can start on
              their phones the same day.
            </p>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "12px", minWidth: 0, maxWidth: "100%" }}>
              <a
                href="https://hrms.flowacord.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Start 30-day free trial of FlowHRMS (opens in a new tab)"
                className="btn-primary"
                style={{
                  minHeight: "44px",
                  maxWidth: "100%",
                  padding: "12px 22px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  whiteSpace: "normal",
                  textAlign: "center",
                }}
              >
                Start 30-day free trial
                <ArrowUpRight size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
              </a>
              <GooglePlayButton product="FlowHRMS" href={PLAY_STORE_LINKS.flowhrms} />
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
