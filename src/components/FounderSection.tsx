"use client";

import React from "react";
import Image from "next/image";
import { Quote, ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeInWhenVisible, ScaleUpWhenVisible, StaggerContainer, StaggerItem } from "./MotionWrappers";

export default function FounderSection() {
  return (
    <section
      id="founder"
      style={{
        position: "relative",
        padding: "120px 0",
        overflow: "hidden",
        backgroundColor: "var(--bg-black)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* Subtle ambient background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(ellipse at center, rgba(113, 102, 243, 0.06) 0%, rgba(7, 6, 20, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="site-wrapper" style={{ position: "relative", zIndex: 2 }}>
        {/* Section tag */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "56px" }}>
          <div className="tag-badge tag-badge-center">
            <span className="status-dot-purple" /> MEET THE FOUNDER
          </div>
          <h2
            className="section-title section-title-center"
            style={{ maxWidth: "700px", margin: "0 auto 16px auto" }}
          >
            The Human Behind{" "}
            <span style={{ color: "var(--brand-secondary)" }}>Flowacord</span>
          </h2>
          <p className="section-subtitle section-subtitle-center">
            A personal note from the founder on why Flowacord exists and the mission that drives us forward.
          </p>
        </FadeInWhenVisible>

        {/* Main Founder Card */}
        <ScaleUpWhenVisible delay={0.1} amount={0.15} initialScale={0.96}>
          <div className="founder-card">
            {/* Left — Portrait Column */}
            <div className="founder-portrait-col">
              {/* Photo glow ring */}
              <div
                style={{
                  position: "relative",
                  width: "220px",
                  height: "220px",
                  borderRadius: "50%",
                  marginBottom: "28px",
                }}
              >
                <div className="founder-glow-ring" />
                <div
                  style={{
                    position: "absolute",
                    inset: "3px",
                    borderRadius: "50%",
                    background: "#0C0A24",
                    zIndex: 1,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "5px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    zIndex: 2,
                  }}
                >
                  <Image
                    src="/founder-portrait.jpg"
                    alt="Ankit Kedia — Founder & CEO of Flowacord"
                    fill
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                    sizes="220px"
                    priority
                  />
                </div>
              </div>

              {/* Name & Title */}
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "var(--text-white)",
                  textAlign: "center",
                  letterSpacing: "-0.01em",
                  marginBottom: "4px",
                }}
              >
                Ankit Kedia
              </h3>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--brand-light)",
                  letterSpacing: "0.06em",
                  textAlign: "center",
                  marginBottom: "24px",
                }}
              >
                FOUNDER &amp; CEO
              </div>

              {/* Credential highlights */}
              <StaggerContainer staggerDelay={0.12} amount={0.3} style={{ width: "100%" }}>
                {[
                  "Enterprise Technology Visionary",
                  "10+ Years in Business Systems",
                  "Fortune-grade Platform Builder",
                ].map((cred, idx) => (
                  <StaggerItem key={idx}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "8px 0",
                        borderTop: idx === 0 ? "1px solid rgba(159, 142, 244, 0.12)" : "none",
                        borderBottom: "1px solid rgba(159, 142, 244, 0.08)",
                      }}
                    >
                      <CheckCircle2
                        size={14}
                        strokeWidth={2.5}
                        style={{ color: "var(--accent-green)", flexShrink: 0 }}
                      />
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "var(--text-gray-300)",
                          lineHeight: 1.4,
                        }}
                      >
                        {cred}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Right — Letter / Note Column */}
            <div className="founder-letter-col">
              {/* Opening quote icon */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: "rgba(113, 102, 243, 0.12)",
                  border: "1px solid rgba(206, 180, 245, 0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                }}
              >
                <Quote size={20} style={{ color: "var(--brand-light)" }} />
              </div>

              {/* Founder's note — first person */}
              <div
                style={{
                  fontSize: "16px",
                  lineHeight: "1.75",
                  color: "var(--text-gray-100)",
                  fontWeight: 400,
                  marginBottom: "28px",
                }}
              >
                <p style={{ marginBottom: "16px" }}>
                  I started Flowacord because I saw a problem hiding in plain sight — Indian
                  businesses running on brilliant instinct but disconnected systems. Tally in
                  one corner, WhatsApp orders in another, HR spreadsheets on someone&apos;s
                  laptop, and the owner making decisions from memory.
                </p>
                <p style={{ marginBottom: "16px" }}>
                  I didn&apos;t want to build &ldquo;another ERP&rdquo; that asks you to throw
                  away what works. Instead, we built a{" "}
                  <span
                    style={{
                      color: "var(--brand-secondary)",
                      fontWeight: 600,
                    }}
                  >
                    connected platform
                  </span>{" "}
                  that wraps around your existing Tally, your existing team habits, and your
                  existing workflows — and aligns them into one living, breathing system.
                </p>
                <p>
                  Our mission is simple:{" "}
                  <span
                    style={{
                      color: "var(--brand-light)",
                      fontWeight: 700,
                      fontStyle: "italic",
                      fontFamily: "var(--font-poppins)",
                    }}
                  >
                    Align. Accelerate. Grow.
                  </span>{" "}
                  — for every Indian business that deserves Fortune 500-grade technology
                  without Fortune 500-level complexity.
                </p>
              </div>

              {/* Digital Signature */}
              <div style={{ marginBottom: "32px" }}>
                <div className="founder-signature">
                  Ankit Kedia
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--text-gray-400)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Founder &amp; CEO, Flowacord
                </div>
              </div>

              {/* CTA */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <a
                  href="#contact"
                  className="btn-primary"
                  style={{
                    padding: "12px 28px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  Let&apos;s Talk
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#philosophy"
                  className="btn-secondary"
                  style={{
                    padding: "12px 28px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  Read Our Vision
                </a>
              </div>
            </div>
          </div>
        </ScaleUpWhenVisible>
      </div>

      {/* Scoped styles for this section */}
      <style>{`
        @keyframes founderGlowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .founder-card {
          max-width: 1080px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 0;
          background-color: rgba(14, 12, 34, 0.85);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(159, 142, 244, 0.18);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6), 0 0 60px rgba(113, 102, 243, 0.08);
        }

        .founder-portrait-col {
          position: relative;
          background: linear-gradient(180deg, #0C0A24 0%, #110E30 50%, #0C0A24 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 48px 32px;
          border-right: 1px solid rgba(159, 142, 244, 0.12);
        }

        .founder-letter-col {
          padding: 52px 48px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .founder-glow-ring {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, rgba(113, 102, 243, 0.5), rgba(206, 180, 245, 0.4), rgba(159, 142, 244, 0.5), rgba(113, 102, 243, 0.5));
          filter: blur(2px);
          animation: founderGlowSpin 8s linear infinite;
        }

        .founder-signature {
          font-family: var(--font-poppins);
          font-size: 28px;
          font-weight: 600;
          font-style: italic;
          color: var(--brand-secondary);
          line-height: 1.2;
          margin-bottom: 6px;
          opacity: 0.9;
        }

        @media (max-width: 860px) {
          .founder-card {
            grid-template-columns: 1fr !important;
          }
          .founder-portrait-col {
            border-right: none !important;
            border-bottom: 1px solid rgba(159, 142, 244, 0.12);
            padding: 40px 24px !important;
          }
          .founder-letter-col {
            padding: 36px 24px !important;
          }
          .founder-signature {
            font-size: 24px;
          }
        }

        @media (max-width: 480px) {
          .founder-letter-col {
            padding: 28px 20px !important;
          }
          .founder-portrait-col {
            padding: 32px 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
