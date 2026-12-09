"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpenCheck, Menu, UserCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FlowacordLogo from "./FlowacordLogo";
import { customEase } from "./MotionWrappers";

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Products", href: "#products" },
    { label: "Tally Connect", href: "#tally" },
    { label: "FlowBiz", href: "#flowbiz" },
    { label: "FlowHRMS", href: "#flowhrms" },
    { label: "Industries", href: "#industries" },
    { label: "Philosophy", href: "#philosophy" },
  ];

  const tickerItems = [
    { num: "01", label: "KEEP TALLY INTACT" },
    { num: "02", label: "FLOWBIZ: TALLY ON EVERY SCREEN" },
    { num: "03", label: "FLOWHRMS: PHONE-FIRST HR" },
    { num: "04", label: "TWO-WAY TALLY SYNC" },
    { num: "05", label: "WHATSAPP PAYMENT REMINDERS" },
    { num: "06", label: "MAP-AREA CHECK-INS" },
    { num: "07", label: "APPROVALS IN ONE TAP" },
    { num: "08", label: "BUILT FOR INDIAN BUSINESSES" },
  ];

  const heroProducts = [
    {
      href: "#product-flowbiz",
      icon: BookOpenCheck,
      accent: "Biz",
      tagline: "Your Tally books, live on every screen.",
    },
    {
      href: "#product-flowhrms",
      icon: UserCheck,
      accent: "HRMS",
      tagline: "Phone-first HR for Indian teams.",
    },
  ];

  return (
    <section
      style={{
        width: "100%",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #7166f3 0%, #7d72f7 50%, #6357ec 100%)",
        color: "#f5f5f5",
        boxShadow: "0 10px 40px rgba(113, 102, 243, 0.18)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background Motion Video & Poster Image with Gemini Logo Removed */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/hero-bg-image.jpg"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "translate(-50%, -50%)",
            opacity: 0.65,
          }}
        >
          <source src="/hero-motion-bg-clean.mp4" type="video/mp4" />
        </video>

        {/* Ambient Purple Gradient & Contrast Mask to ensure high readability */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(7, 6, 20, 0.90) 0%, rgba(18, 14, 46, 0.72) 48%, rgba(113, 102, 243, 0.28) 100%)",
          }}
        />

        {/* Bottom Fade into Obsidian Ticker Strip */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "140px",
            background: "linear-gradient(to top, #070614, transparent)",
          }}
        />
      </div>

      {/* Main Full-Width Hero Content Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1380px",
          margin: "0 auto",
          padding: "28px clamp(16px, 4vw, 64px) 0",
          position: "relative",
          zIndex: 2,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Navigation Bar inside Full-Width Hero */}
        <motion.nav
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: customEase }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0",
            position: "relative",
            zIndex: 20,
            flexShrink: 0,
          }}
        >
          {/* Brand Logo */}
          <FlowacordLogo size={32} textColor="#f5f5f5" acordColor="#ceb4f5" />

          {/* Desktop Nav links & CTA */}
          <div className="desktop-nav">
            <div
              className="desktop-nav-links"
              style={{
                display: "flex",
                fontSize: "14px",
                fontWeight: 500,
                color: "rgba(245, 245, 245, 0.9)",
              }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{ transition: "opacity 0.2s", whiteSpace: "nowrap" }}
                  onMouseOver={(e) => (e.currentTarget.style.opacity = "0.7")}
                  onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className="btn-primary"
              style={{
                padding: "9px 22px",
                borderRadius: "9999px",
                fontSize: "13px",
              }}
            >
              Request Demo
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.nav>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              style={{
                position: "absolute",
                top: "84px",
                left: "16px",
                right: "16px",
                backgroundColor: "rgba(7, 6, 20, 0.96)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(206, 180, 245, 0.3)",
                borderRadius: "14px",
                padding: "24px 20px",
                zIndex: 30,
                boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "var(--text-white)",
                    padding: "8px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary"
                style={{
                  textAlign: "center",
                  padding: "12px",
                  borderRadius: "8px",
                  fontWeight: 600,
                  marginTop: "8px",
                }}
              >
                Schedule Executive Demo
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Main Content */}
        {/* Equal space above and below keeps the block centred between the nav and the ticker */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "clamp(40px, 8vh, 96px) 0" }}>
          <div style={{ maxWidth: "820px", position: "relative", zIndex: 2 }}>
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: customEase }}
              style={{
                fontSize: "clamp(32px, 4.2vw, 60px)",
                fontWeight: 400,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                color: "#f5f5f5",
                marginBottom: "20px",
              }}
            >
              Build Business, Your&nbsp;Way.<br />
              Make It <span style={{ color: "#ceb4f5", fontStyle: "italic" }}>Smarter.</span>
            </motion.h1>


            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: customEase }}
              style={{
                fontSize: "clamp(15px, 1.4vw, 19px)",
                fontWeight: 500,
                lineHeight: 1.55,
                color: "rgba(245, 245, 245, 0.9)",
                maxWidth: "600px",
                marginBottom: "32px",
              }}
            >
              Don&apos;t replace everything. Connect everything. Flowacord brings your people,
              processes, data, and existing technology into seamless alignment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: customEase }}
              className="hero-cta-group"
              style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}
            >
              <a
                href="#contact"
                className="btn-primary"
                style={{
                  padding: "16px 32px",
                  borderRadius: "9999px",
                  fontSize: "15px",
                  textAlign: "center",
                }}
              >
                Schedule Executive Demo
                <ArrowRight size={17} />
              </a>

              <a
                href="#architecture"
                className="btn-secondary"
                style={{
                  padding: "15px 26px",
                  borderRadius: "9999px",
                  fontSize: "15px",
                  textAlign: "center",
                }}
              >
                How Flowacord Works
                <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Product Dock: FlowBiz & FlowHRMS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: customEase }}
            >
              <div
                style={{
                  marginTop: "36px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "rgba(206, 180, 245, 0.9)",
                }}
              >
                OUR PRODUCTS
              </div>
              <div className="hero-product-dock" style={{ marginTop: "12px" }}>
                {heroProducts.map((product) => {
                  const Icon = product.icon;
                  return (
                    <a key={product.href} href={product.href} className="hero-product-card">
                      <span
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "12px",
                          background: "linear-gradient(135deg, #7166f3 0%, #9f8ef4 60%, #ceb4f5 100%)",
                          boxShadow: "0 6px 18px rgba(113, 102, 243, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#FFFFFF",
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} strokeWidth={2.2} />
                      </span>
                      <span style={{ minWidth: 0 }}>
                        <span style={{ display: "block", fontSize: "17px", fontWeight: 700, letterSpacing: "-0.02em", color: "#f5f5f5" }}>
                          Flow<span style={{ color: "#ceb4f5" }}>{product.accent}</span>
                        </span>
                        <span style={{ display: "block", fontSize: "13px", lineHeight: 1.4, color: "rgba(245, 245, 245, 0.78)" }}>
                          {product.tagline}
                        </span>
                      </span>
                      <ArrowRight size={18} className="hero-product-arrow" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width Infinite Feature Marquee Ticker */}
      <div className="infinite-ticker-wrapper">
        <div className="infinite-ticker-inner">
          <div className="infinite-ticker-track">
            {tickerItems.map((item, idx) => (
              <div key={`track1-${idx}`} className="infinite-ticker-item">
                <span className="infinite-ticker-num">[ {item.num} ]</span>
                <span className="infinite-ticker-label">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="infinite-ticker-track" aria-hidden="true">
            {tickerItems.map((item, idx) => (
              <div key={`track2-${idx}`} className="infinite-ticker-item">
                <span className="infinite-ticker-num">[ {item.num} ]</span>
                <span className="infinite-ticker-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
