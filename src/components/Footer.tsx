"use client";

import React from "react";
import FlowacordLogo from "./FlowacordLogo";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { FadeInWhenVisible } from "./MotionWrappers";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--bg-black)", padding: "80px 0 40px 0" }}>
      <div className="site-wrapper">
        {/* Main Footer Columns */}
        <FadeInWhenVisible amount={0.15}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "48px",
              marginBottom: "64px",
            }}
          >
            {/* Brand & Slogan Column */}
            <div>
              <div style={{ marginBottom: "16px" }}>
                <FlowacordLogo size={30} textColor="#f5f5f5" acordColor="#ceb4f5" />
              </div>

              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "var(--brand-secondary)",
                  letterSpacing: "0.1em",
                  marginBottom: "12px",
                }}
              >
                ALIGN. ACCELERATE. GROW.
              </div>

              <p style={{ fontSize: "14px", lineHeight: "1.65", color: "var(--text-gray-400)", maxWidth: "320px", marginBottom: "20px" }}>
                A connected business technology ecosystem bringing people, processes, data, and technology into alignment.
              </p>

              <div style={{ fontSize: "13px", color: "var(--brand-light)" }}>
                <strong>Founder:</strong> Ankit Kedia
              </div>
            </div>

            {/* Solutions & Products */}
            <div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 700, color: "var(--text-white)", marginBottom: "16px", letterSpacing: "0.08em" }}>
                PRODUCTS
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px", color: "var(--text-gray-300)" }}>
                <li><a href="#tally" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Tally Compatibility</a></li>
                <li><a href="#flowbiz" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>FlowBiz: Tally on Every Screen</a></li>
                <li><a href="#flowhrms" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>FlowHRMS: Phone-first HR</a></li>
                <li><a href="#dashboard" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Executive MIS Dashboard</a></li>
                <li><a href="#adoption" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Custom Modules</a></li>
              </ul>
            </div>

            {/* Company & Philosophy */}
            <div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 700, color: "var(--text-white)", marginBottom: "16px", letterSpacing: "0.08em" }}>
                COMPANY
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px", color: "var(--text-gray-300)" }}>
                <li><a href="#philosophy" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Vision & Mission</a></li>
                <li><a href="#philosophy" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Brand Philosophy</a></li>
                <li><a href="#industries" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Supported Industries</a></li>
                <li><a href="#faq" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Frequently Asked Questions</a></li>
                <li><a href="#contact" style={{ transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#FFF"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-gray-300)"}>Request Demonstration</a></li>
              </ul>
            </div>

            {/* Contact Details from PDF Page 7 */}
            <div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 700, color: "var(--text-white)", marginBottom: "16px", letterSpacing: "0.08em" }}>
                CONTACT & HEADQUARTERS
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px", color: "var(--text-gray-300)" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <MapPin size={16} color="var(--brand-secondary)" style={{ flexShrink: 0, marginTop: "3px" }} />
                  <span>830, Jayadev Vihar, Lane No.5, Bhubaneswar 751013, Odisha, India</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Phone size={16} color="var(--brand-secondary)" style={{ flexShrink: 0 }} />
                  <a href="tel:+918908888880" style={{ color: "var(--brand-light)" }}>+91 89088 88880</a>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Mail size={16} color="var(--brand-secondary)" style={{ flexShrink: 0 }} />
                  <a href="mailto:info@flowacord.com" style={{ color: "var(--brand-light)" }}>info@flowacord.com</a>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Globe size={16} color="var(--brand-secondary)" style={{ flexShrink: 0 }} />
                  <span>www.flowacord.com</span>
                </div>
              </div>
            </div>
          </div>
        </FadeInWhenVisible>

        {/* Bottom Legal Copyright Bar */}
        <div
          style={{
            borderTop: "1px solid var(--border-dark)",
            paddingTop: "28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            fontSize: "12px",
            color: "var(--text-gray-400)",
            fontFamily: "var(--font-sans)",
          }}
        >
          <div>
            © {new Date().getFullYear()} FLOWACORD. All rights reserved. &ldquo;ALIGN. ACCELERATE. GROW.&rdquo;
          </div>
          <div style={{ display: "flex", gap: "20px" }}>
            <span style={{ color: "var(--brand-light)" }}>ENTERPRISE PRIVACY GUARANTEE</span>
            <span>TERMS</span>
            <span>SECURITY</span>
          </div>
        </div>
        <p style={{ marginTop: "18px", fontSize: "11px", lineHeight: 1.6, color: "var(--text-gray-500)", fontFamily: "var(--font-sans)" }}>
          FlowBiz is an independent product and is not made by or affiliated with Tally Solutions.
          Tally, TallyPrime and Tally.ERP 9 are trademarks of their respective owner.
        </p>
      </div>
    </footer>
  );
}
