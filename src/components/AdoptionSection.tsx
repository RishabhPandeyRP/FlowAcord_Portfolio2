"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Database, Zap, Users, TrendingUp } from "lucide-react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

export default function AdoptionSection() {
  return (
    <section id="adoption" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            PRACTICAL STEP-BY-STEP ADOPTION
          </div>
          <h2 className="section-title section-title-center">
            Your Business, Your Way.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            You don&apos;t have to replace everything. You don&apos;t have to transform everything today.
            Start with one problem, connect one system, automate one process, and build from there.
          </p>
        </FadeInWhenVisible>

        {/* 4-Step Practical Roadmap */}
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
              step: "01",
              title: "Connect One System",
              desc: "Plug Flowacord into your supported Tally or existing database. Zero migration downtime, zero changes to accounting routines.",
              icon: Database,
            },
            {
              step: "02",
              title: "Automate One Bottleneck",
              desc: "Solve your highest friction point first — whether that is WhatsApp payment follow-ups, quotation approvals, or dispatch tracking.",
              icon: Zap,
            },
            {
              step: "03",
              title: "Empower Your Teams",
              desc: "Give owners and accountants live Tally books on the phone with FlowBiz, and give your team phone check-ins, leave and one-tap approvals with FlowHRMS.",
              icon: Users,
            },
            {
              step: "04",
              title: "Orchestrate & Scale",
              desc: "Unlock executive AI dashboards, predictive demand alerts, and customized modules tailored to your unique operational processes.",
              icon: TrendingUp,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={idx}>
                <div
                  className="enterprise-card"
                  style={{
                    padding: "32px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "20px",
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
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "var(--brand-secondary)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        STEP {item.step}
                      </span>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          backgroundColor: "rgba(113, 102, 243, 0.14)",
                          border: "1px solid rgba(206, 180, 245, 0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--brand-light)",
                        }}
                      >
                        <Icon size={18} strokeWidth={2.2} />
                      </div>
                    </div>
                    <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--text-white)", marginBottom: "10px" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "14px", lineHeight: "1.65", color: "var(--text-gray-300)" }}>
                      {item.desc}
                    </p>
                  </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--brand-light)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.04em", fontFamily: "var(--font-sans)" }}>
                  <CheckCircle2 size={15} color="var(--accent-green)" />
                  <span>RAPID 48H DEPLOYMENT</span>
                </div>
              </div>
            </StaggerItem>
          );
        })}
        </StaggerContainer>

        {/* Strategic Adoption Quote Banner */}
        <FadeInWhenVisible delay={0.2} amount={0.2}>
          <div
            style={{
              maxWidth: "960px",
              margin: "0 auto",
              backgroundColor: "#0F0C28",
              border: "1px solid rgba(159, 142, 244, 0.2)",
              borderRadius: "16px",
              padding: "36px 40px",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(113, 102, 243, 0.12)",
            }}
          >
            <blockquote
              style={{
                fontSize: "clamp(18px, 2.2vw, 24px)",
                fontWeight: 700,
                lineHeight: 1.45,
                color: "var(--text-white)",
                marginBottom: "14px",
                fontStyle: "italic",
              }}
            >
              &ldquo;The question is no longer whether your business will adopt technology.
              The question is how fast you can adapt. Businesses that adapt faster will have an enduring advantage.&rdquo;
            </blockquote>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--brand-light)",
                letterSpacing: "0.08em",
              }}
            >
              — THE FLOWACORD PHILOSOPHY
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
