"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeInWhenVisible, ScaleUpWhenVisible } from "./MotionWrappers";

export default function WormholeCta() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    software: "Tally Prime",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const bottomY = height * 0.96;
      const numLongitudes = 40;
      const numLatitudes = 16;

      ctx.lineWidth = 1.2;

      // 1. Latitude rings
      for (let i = 0; i < numLatitudes; i++) {
        const t = (i + (offset % 1)) / numLatitudes;
        const y = height * (0.05 + Math.pow(t, 2.2) * 0.9);
        const radiusX = (width * 0.58) * (1 - Math.pow(t, 0.7) * 0.78);
        const radiusY = radiusX * 0.32 * (1 - t * 0.3);

        ctx.beginPath();
        ctx.ellipse(centerX, y, radiusX, radiusY, 0, 0, Math.PI * 2);

        const alpha = 0.16 + (1 - t) * 0.48;
        ctx.strokeStyle = `rgba(159, 142, 244, ${alpha})`;
        ctx.stroke();
      }

      // 2. Longitude curves
      for (let i = 0; i < numLongitudes; i++) {
        const angle = (i / numLongitudes) * Math.PI * 2;
        const topRadiusX = width * 0.58;
        const topRadiusY = topRadiusX * 0.32;
        const topX = centerX + Math.cos(angle) * topRadiusX;
        const topY = height * 0.05 + Math.sin(angle) * topRadiusY;

        const bottomRadiusX = width * 0.12;
        const bottomRadiusY = bottomRadiusX * 0.25;
        const botX = centerX + Math.cos(angle) * bottomRadiusX;
        const botY = bottomY + Math.sin(angle) * bottomRadiusY;

        const controlX = centerX + Math.cos(angle) * (width * 0.22);
        const controlY = height * 0.65;

        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo(controlX, controlY, botX, botY);

        const depthAlpha = 0.12 + Math.sin(angle) * 0.08 + 0.15;
        ctx.strokeStyle = `rgba(113, 102, 243, ${depthAlpha})`;
        ctx.stroke();
      }

      // 3. Central singularity glow at the base
      const glowGrad = ctx.createRadialGradient(
        centerX,
        bottomY,
        0,
        centerX,
        bottomY,
        width * 0.28
      );
      glowGrad.addColorStop(0, "rgba(206, 180, 245, 0.55)");
      glowGrad.addColorStop(0.3, "rgba(113, 102, 243, 0.35)");
      glowGrad.addColorStop(1, "rgba(7, 6, 20, 0)");

      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(centerX, bottomY, width * 0.28, 0, Math.PI * 2);
      ctx.fill();

      offset += 0.0035;
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "120px 0 110px 0",
        overflow: "hidden",
        backgroundColor: "var(--bg-black)",
        borderBottom: "1px solid var(--border-dark)",
      }}
    >
      {/* 3D Hyperbolic Canvas Funnel Background */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />

      <div className="site-wrapper" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            maxWidth: "760px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          {/* Tag */}
          <FadeInWhenVisible amount={0.25}>
            {/* Pill Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 18px",
                backgroundColor: "rgba(113, 102, 243, 0.15)",
                border: "1px solid rgba(159, 142, 244, 0.25)",
                borderRadius: "9999px",
                color: "var(--brand-light)",
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                marginBottom: "28px",
              }}
            >
              ALIGN • ACCELERATE • GROW
            </div>

            {/* Heading */}
            <h2
              style={{
                fontSize: "clamp(44px, 6.4vw, 76px)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
                color: "var(--text-white)",
                marginBottom: "20px",
                textShadow: "0 10px 40px rgba(0,0,0,0.8)",
              }}
            >
              Align your business.<br />
              Accelerate your execution.
            </h2>

            <p
              style={{
                fontSize: "16px",
                lineHeight: "1.6",
                color: "var(--text-gray-300)",
                maxWidth: "580px",
                margin: "0 auto 40px auto",
              }}
            >
              Connect Tally, streamline sales on WhatsApp, and automate workforce payroll.
              Schedule a confidential 1-on-1 strategy demonstration for your leadership team.
            </p>
          </FadeInWhenVisible>

          {/* Consultation Form */}
          <ScaleUpWhenVisible delay={0.15} amount={0.2} initialScale={0.95}>
            {submitted ? (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  backgroundColor: "#0D2218",
                  border: "1px solid var(--accent-green)",
                  padding: "20px 32px",
                  borderRadius: "14px",
                  color: "var(--accent-green)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 600,
                  boxShadow: "0 10px 30px rgba(0, 255, 136, 0.2)",
                }}
              >
                <CheckCircle2 size={20} />
                <span>
                  REQUEST RECEIVED. Ankit Kedia&apos;s executive advisory team will contact you within 4 business hours.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="enterprise-card"
                style={{
                  backgroundColor: "rgba(13, 10, 38, 0.9)",
                  backdropFilter: "blur(14px)",
                  border: "1px solid rgba(159, 142, 244, 0.22)",
                  borderRadius: "16px",
                  padding: "36px 32px",
                  maxWidth: "600px",
                  margin: "0 auto",
                  textAlign: "left",
                  boxShadow: "0 25px 60px rgba(0, 0, 0, 0.8)",
                }}
              >
                <div className="form-row-2col">
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontFamily: "var(--font-sans)", fontWeight: 700, letterSpacing: "0.04em", color: "var(--brand-light)", marginBottom: "8px" }}>
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      style={{
                        width: "100%",
                        backgroundColor: "#080617",
                        border: "1px solid rgba(159, 142, 244, 0.18)",
                        borderRadius: "10px",
                        padding: "12px 16px",
                        color: "#fff",
                        fontSize: "14px",
                        fontFamily: "var(--font-sans)",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontFamily: "var(--font-sans)", fontWeight: 700, letterSpacing: "0.04em", color: "var(--brand-light)", marginBottom: "8px" }}>
                      COMPANY NAME
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Apex Industries"
                      style={{
                        width: "100%",
                        backgroundColor: "#080617",
                        border: "1px solid rgba(159, 142, 244, 0.18)",
                        borderRadius: "10px",
                        padding: "12px 16px",
                        color: "#fff",
                        fontSize: "14px",
                        fontFamily: "var(--font-sans)",
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                <div className="form-row-2col" style={{ marginBottom: "24px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontFamily: "var(--font-sans)", fontWeight: 700, letterSpacing: "0.04em", color: "var(--brand-light)", marginBottom: "8px" }}>
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      style={{
                        width: "100%",
                        backgroundColor: "#080617",
                        border: "1px solid rgba(159, 142, 244, 0.18)",
                        borderRadius: "10px",
                        padding: "12px 16px",
                        color: "#fff",
                        fontSize: "14px",
                        fontFamily: "var(--font-sans)",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontFamily: "var(--font-sans)", fontWeight: 700, letterSpacing: "0.04em", color: "var(--brand-light)", marginBottom: "8px" }}>
                      CURRENT PRIMARY SOFTWARE
                    </label>
                    <select
                      value={formData.software}
                      onChange={(e) => setFormData({ ...formData, software: e.target.value })}
                      style={{
                        width: "100%",
                        backgroundColor: "#080617",
                        border: "1px solid rgba(159, 142, 244, 0.18)",
                        borderRadius: "10px",
                        padding: "12px 16px",
                        color: "#fff",
                        fontSize: "14px",
                        fontFamily: "var(--font-sans)",
                        outline: "none",
                      }}
                    >
                      <option value="Tally Prime">Tally Prime / ERP 9</option>
                      <option value="Spreadsheets">Spreadsheets (Excel / Google Sheets)</option>
                      <option value="Custom ERP">Custom / Legacy ERP</option>
                      <option value="Other">Other Accounting Software</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "14px",
                    fontSize: "14px",
                    fontWeight: 600,
                    borderRadius: "10px",
                  }}
                >
                  Schedule Strategy Consultation
                  <ArrowRight size={16} />
                </button>

                <div style={{ marginTop: "16px", textAlign: "center", fontSize: "12px", color: "var(--text-gray-400)", fontFamily: "var(--font-sans)" }}>
                  ✓ Confidential • No ERP Replacement • 48-Hour Rapid Rollout
                </div>
              </form>
            )}
          </ScaleUpWhenVisible>
        </div>
      </div>
    </section>
  );
}
