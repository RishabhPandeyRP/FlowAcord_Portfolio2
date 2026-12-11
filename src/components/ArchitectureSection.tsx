"use client";

import React from "react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

/* Left to right: what you keep, what links it, what your team gets */
const parts = [
  {
    title: "Tally stays on your computer",
    text: "TallyPrime or Tally.ERP 9, with your ledgers as they are. Your accountant keeps working in it.",
    isFlowacord: false,
  },
  {
    title: "A free connector links it",
    text: "It runs on the Tally computer. Entries made in FlowBiz go straight into Tally.",
    isFlowacord: true,
  },
  {
    title: "Your team uses web and phone apps",
    text: "FlowBiz for the books and payment reminders. FlowHRMS for attendance, approvals and payroll inputs.",
    isFlowacord: false,
  },
];

export default function ArchitectureSection() {
  return (
    <section
      id="architecture"
      style={{
        padding: "clamp(64px, 9vw, 100px) 0",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 64px)" }}>
          <h2 className="section-title section-title-center">
            Don&apos;t replace everything.<br />
            Connect everything.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Flowacord adds web and phone apps around the software you already run, instead of replacing it.
          </p>
        </FadeInWhenVisible>

        {/*
          The three parts sit in one row when there is room (container wider than 760px)
          and stack in reading order below that, so the sequence never breaks into 2 + 1.
        */}
        <StaggerContainer
          staggerDelay={0.12}
          amount={0.2}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            maxWidth: "1040px",
            margin: "0 auto",
          }}
        >
          {parts.map((part) => (
            <StaggerItem
              key={part.title}
              style={{
                flexGrow: 1,
                flexBasis: "calc((760px - 100%) * 999)",
                minWidth: 0,
              }}
            >
              <div
                className="enterprise-card"
                style={{
                  height: "100%",
                  padding: "clamp(20px, 3vw, 28px) clamp(18px, 3vw, 24px)",
                  ...(part.isFlowacord
                    ? {
                        backgroundColor: "#120F2F",
                        border: "1px solid var(--brand-primary)",
                        boxShadow: "0 0 36px rgba(113, 102, 243, 0.22)",
                      }
                    : {}),
                }}
              >
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "var(--text-white)",
                    marginBottom: "10px",
                    lineHeight: 1.35,
                  }}
                >
                  {part.title}
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-gray-300)" }}>{part.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
