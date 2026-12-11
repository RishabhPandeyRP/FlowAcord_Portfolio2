"use client";

import React, { useState } from "react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

const AMBER = "#FFAA33";

/* Where the numbers live today, and what changes once Flowacord is in place */
const tools = [
  {
    name: "Tally",
    role: "Accounts",
    today: "Only on the office computer",
    connected: "On web and phone too, with FlowBiz",
  },
  {
    name: "Excel",
    role: "Daily sales register",
    today: "Typed into Tally a second time",
    connected: "Entered once in FlowBiz, posted into Tally",
  },
  {
    name: "WhatsApp",
    role: "Payment follow-ups",
    today: "Sent by hand, when someone remembers",
    connected: "FlowBiz sends WhatsApp and email reminders with a payment link",
  },
  {
    name: "Paper register",
    role: "Attendance",
    today: "Counted by hand before payroll",
    connected: "Phone check-in on FlowHRMS, payroll from approved days",
  },
];

/* What that costs the business */
const problems = [
  {
    title: "Goods go out to customers who already owe you",
    text: "Sales and dispatch can't see a customer's balance before they ship.",
  },
  {
    title: "Typing a sale twice invites mistakes",
    text: "A sale written in a sheet and typed into Tally again can come out different.",
  },
  {
    title: "Payments come in late",
    text: "Without regular reminders, customers pay when they get around to it.",
  },
  {
    title: "Salaries wait for the register",
    text: "Payroll can't start until someone has counted every day for every person.",
  },
];

export default function ProblemSection() {
  const [isConnected, setIsConnected] = useState(false);

  const toggleButton = (active: boolean, label: string, onClick: () => void, activeStyle: React.CSSProperties) => (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{
        flex: "1 1 0",
        minWidth: 0,
        minHeight: "44px",
        padding: "8px 10px",
        borderRadius: "9999px",
        fontSize: "13px",
        fontWeight: 600,
        lineHeight: 1.2,
        fontFamily: "var(--font-sans)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "transparent",
        color: "var(--text-gray-300)",
        backgroundColor: "transparent",
        transition: "background-color 0.2s, color 0.2s, border-color 0.2s",
        ...(active ? activeStyle : {}),
      }}
    >
      {label}
    </button>
  );

  return (
    <section
      id="problem"
      style={{
        padding: "clamp(64px, 9vw, 110px) 0 clamp(56px, 8vw, 90px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 64px)" }}>
          <h2
            className="section-title section-title-center"
            style={{ maxWidth: "760px", marginInline: "auto", textWrap: "balance" }}
          >
            Tally, Excel and WhatsApp don&apos;t talk to each other.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            So someone types the same numbers into each one. You only see where you stand at month-end.
          </p>
        </FadeInWhenVisible>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
            gap: "clamp(32px, 5vw, 54px)",
            alignItems: "center",
          }}
        >
          {/* Before / after view of the four places business data usually sits */}
          <FadeInWhenVisible amount={0.25} style={{ minWidth: 0 }}>
            <div
              style={{
                width: "100%",
                maxWidth: "520px",
                margin: "0 auto",
                backgroundColor: "#0B091E",
                border: "1px solid rgba(159, 142, 244, 0.2)",
                borderRadius: "20px",
                padding: "clamp(16px, 4vw, 24px)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div
                role="group"
                aria-label="Compare"
                style={{
                  display: "flex",
                  gap: "4px",
                  width: "100%",
                  padding: "4px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(7, 6, 20, 0.8)",
                  border: "1px solid rgba(159, 142, 244, 0.22)",
                }}
              >
                {toggleButton(!isConnected, "Today", () => setIsConnected(false), {
                  color: AMBER,
                  backgroundColor: "rgba(255, 170, 51, 0.14)",
                  borderColor: "rgba(255, 170, 51, 0.35)",
                })}
                {toggleButton(isConnected, "With Flowacord", () => setIsConnected(true), {
                  color: "#FFFFFF",
                  backgroundColor: "rgba(113, 102, 243, 0.3)",
                  borderColor: "rgba(206, 180, 245, 0.45)",
                })}
              </div>

              <p
                aria-live="polite"
                style={{
                  margin: "16px 0",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  color: "var(--text-gray-100)",
                }}
              >
                {isConnected
                  ? "Tally stays where it is. Each entry is made once."
                  : "Nothing connects these four. Numbers are copied between them by hand."}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))",
                  gap: "12px",
                }}
              >
                {tools.map((tool) => (
                  <li
                    key={tool.name}
                    style={{
                      minWidth: 0,
                      backgroundColor: "rgba(7, 6, 20, 0.7)",
                      border: isConnected
                        ? "1px solid rgba(206, 180, 245, 0.35)"
                        : "1px solid rgba(255, 170, 51, 0.25)",
                      borderRadius: "12px",
                      padding: "14px",
                      transition: "border-color 0.25s ease",
                    }}
                  >
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-white)" }}>{tool.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-gray-300)", marginTop: "2px" }}>{tool.role}</div>
                    <div
                      style={{
                        marginTop: "10px",
                        fontSize: "13px",
                        lineHeight: 1.45,
                        color: isConnected ? "var(--brand-light)" : AMBER,
                      }}
                    >
                      {isConnected ? tool.connected : tool.today}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInWhenVisible>

          {/* What disconnected tools cost */}
          <StaggerContainer
            staggerDelay={0.12}
            amount={0.2}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
              gap: "20px",
              minWidth: 0,
            }}
          >
            {problems.map((problem) => (
              <StaggerItem key={problem.title}>
                <div
                  className="enterprise-card"
                  style={{
                    padding: "clamp(20px, 3vw, 26px) clamp(18px, 3vw, 24px)",
                    height: "100%",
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
                    {problem.title}
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-gray-300)" }}>{problem.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
