"use client";

import React from "react";
import FlowacordLogo from "./FlowacordLogo";
import { Compass, Zap, TrendingUp, Target, ShieldCheck } from "lucide-react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

export default function VisionSection() {
  return (
    <section id="philosophy" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            BRAND PHILOSOPHY & VISION
          </div>
          <h2 className="section-title section-title-center">
            ALIGN. ACCELERATE. GROW.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FLOWACORD represents business moving forward through alignment — bringing people,
            processes, data, and technology into harmony so operations truly flow.
          </p>
        </FadeInWhenVisible>

        {/* 3 Pillars of Philosophy */}
        <StaggerContainer
          staggerDelay={0.15}
          amount={0.2}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "28px",
            marginBottom: "64px",
          }}
        >
          {[
            {
              step: "01",
              title: "ALIGN",
              sub: "People, Systems & Data",
              desc: "Break down the walls between Tally accounting, sales reps, operational staff, and leadership into one synchronized rhythm.",
              icon: Compass,
            },
            {
              step: "02",
              title: "ACCELERATE",
              sub: "Decisions & Workflows",
              desc: "Eliminate manual paperwork, phone call approvals, and delayed reporting with automated WhatsApp triggers and real-time alerts.",
              icon: Zap,
            },
            {
              step: "03",
              title: "GROW",
              sub: "Sustainable Enterprise Scale",
              desc: "Empower business owners to scale confidently across multiple branches, larger teams, and complex supply chains with zero chaos.",
              icon: TrendingUp,
            },
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={idx}>
                <div
                  className="enterprise-card"
                  style={{
                    padding: "36px 28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "20px",
                    backgroundColor: "#0C0A24",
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
                      <div
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "var(--brand-secondary)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        PILLAR {pillar.step}
                      </div>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          backgroundColor: "rgba(113, 102, 243, 0.12)",
                          border: "1px solid rgba(206, 180, 245, 0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--brand-light)",
                        }}
                      >
                        <Icon size={18} strokeWidth={2.2} />
                      </div>
                    </div>

                    <h3 style={{ fontSize: "24px", fontWeight: 900, color: "var(--text-white)", letterSpacing: "0.02em", marginBottom: "4px" }}>
                      {pillar.title}
                    </h3>
                    <div style={{ fontSize: "13px", color: "var(--brand-light)", fontWeight: 600, marginBottom: "14px" }}>
                      {pillar.sub}
                    </div>

                    <p style={{ fontSize: "14px", lineHeight: "1.65", color: "var(--text-gray-300)" }}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Vision & Promise Dual Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: "28px",
            maxWidth: "1080px",
            margin: "0 auto",
          }}
        >
          {/* Vision Box */}
          <FadeInWhenVisible direction="right" distance={30} amount={0.2}>
            <div
              className="enterprise-card"
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid rgba(159, 142, 244, 0.16)",
                borderRadius: "14px",
                padding: "36px",
                height: "100%",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 700, color: "var(--brand-secondary)", letterSpacing: "0.06em" }}>
                  OUR VISION
                </span>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(113, 102, 243, 0.12)", border: "1px solid rgba(206, 180, 245, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-light)" }}>
                  <Target size={16} strokeWidth={2.2} />
                </div>
              </div>
              <h4 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-white)", marginBottom: "12px", lineHeight: 1.4 }}>
                &ldquo;To build technology that helps Indian businesses become more connected, intelligent, efficient, and globally competitive.&rdquo;
              </h4>
              <p style={{ fontSize: "13px", lineHeight: "1.65", color: "var(--text-gray-400)" }}>
                Building a globally trusted enterprise platform with Fortune 500-scale ambition, engineered ground-up for the realities of Indian business.
              </p>
            </div>
          </FadeInWhenVisible>

          {/* Promise Box */}
          <FadeInWhenVisible direction="left" distance={30} amount={0.2}>
            <div
              className="enterprise-card"
              style={{
                backgroundColor: "#130F33",
                border: "1px solid rgba(159, 142, 244, 0.28)",
                borderRadius: "14px",
                padding: "36px",
                boxShadow: "0 10px 30px rgba(113, 102, 243, 0.15)",
                height: "100%",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 700, color: "var(--brand-light)", letterSpacing: "0.06em" }}>
                  THE FLOWACORD PROMISE
                </span>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(113, 102, 243, 0.12)", border: "1px solid rgba(206, 180, 245, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-light)" }}>
                  <ShieldCheck size={16} strokeWidth={2.2} />
                </div>
              </div>
              <h4 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-white)", marginBottom: "12px", lineHeight: 1.4 }}>
                &ldquo;Align your business. Accelerate your execution. Grow with confidence.&rdquo;
              </h4>
              <p style={{ fontSize: "13px", lineHeight: "1.65", color: "var(--text-gray-300)" }}>
                We stand for connected systems, intelligent workflows, practical technology adoption, and sustainable business growth.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
}
