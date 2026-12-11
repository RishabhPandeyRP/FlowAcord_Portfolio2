"use client";

import React, { useId, useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible, StaggerContainer, StaggerItem, customEase } from "./MotionWrappers";

const linkStyle: React.CSSProperties = {
  color: "var(--brand-light)",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Do we have to replace Tally or our existing software?",
    a: "No. Flowacord connects to the software you already use instead of replacing it. Your accountants keep working in TallyPrime or Tally.ERP 9, and FlowBiz puts the same books on the web and on phones for everyone else.",
  },
  {
    q: "What is the relationship between Flowacord, FlowBiz, and FlowHRMS?",
    a: "Flowacord is the company. FlowBiz and FlowHRMS are its two products. FlowBiz puts your Tally books on the web and on your phone. FlowHRMS runs attendance, approvals, field visits, tasks and payroll inputs from the phone. You can use either one, or both.",
  },
  {
    q: "How does WhatsApp automation work for our business?",
    a: "FlowBiz sends payment reminders to customers who owe you, on WhatsApp and by email. Each reminder includes a payment link, so the customer can pay straight away.",
  },
  {
    q: "Can our on-ground sales representatives use Flowacord on mobile?",
    a: "Yes. Both products have Android and iOS apps as well as a web app. In FlowBiz, your team can look up parties and outstanding bills and record entries that are posted to Tally. In FlowHRMS, field staff check in, log visits and complete tasks with photo proof.",
  },
  {
    q: "How long does implementation take?",
    a: (
      <>
        FlowHRMS can go live the same day, and you can sign up yourself at{" "}
        <a href="https://hrms.flowacord.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          hrms.flowacord.com
        </a>
        . For FlowBiz, setup depends on how your Tally is installed. We&apos;ll walk you through it on a demo.
      </>
    ),
  },
  {
    q: "Can Flowacord accommodate our company's unique workflows?",
    a: "Yes. We also build custom modules and connectors, for example a discount approval chain, production job cards or branch-wise commission tracking.",
  },
  {
    q: "How is our sensitive financial and customer data secured?",
    a: "Access is role-based: each person sees only the companies and sections you allow. We'll walk you through the rest of the security setup on a demo.",
  },
  {
    q: "How do we get started with Flowacord?",
    a: (
      <>
        <a href="#contact" style={linkStyle}>Book a demo</a> or call{" "}
        <a href="tel:+918908888880" style={linkStyle}>+91 89088 88880</a>. Both products come with a 30-day free trial.
      </>
    ),
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" style={{ padding: "clamp(72px, 10vw, 100px) 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "clamp(32px, 5vw, 48px)" }}>
          <h2 className="section-title section-title-center">
            Frequently asked questions
          </h2>
        </FadeInWhenVisible>

        {/* Accordion */}
        <StaggerContainer staggerDelay={0.08} amount={0.2} style={{ maxWidth: "840px", margin: "0 auto" }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `${baseId}-q${idx}`;
            const panelId = `${baseId}-a${idx}`;
            return (
              <StaggerItem key={faq.q}>
                <div
                  style={{
                    backgroundColor: isOpen ? "rgba(17, 15, 43, 0.7)" : "transparent",
                    borderRadius: "14px",
                    border: isOpen ? "1px solid rgba(159, 142, 244, 0.2)" : "1px solid transparent",
                    borderBottom: isOpen ? "1px solid rgba(159, 142, 244, 0.2)" : "1px solid rgba(159, 142, 244, 0.1)",
                    padding: "0 clamp(14px, 3vw, 24px)",
                    marginBottom: "8px",
                    transition: "background-color 0.25s ease, border-color 0.25s ease",
                  }}
                >
                  <h3 style={{ margin: 0 }}>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      style={{
                        width: "100%",
                        minHeight: "56px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "16px",
                        padding: "18px 0",
                        textAlign: "left",
                        color: isOpen ? "#FFFFFF" : "var(--text-gray-100)",
                        transition: "color 0.2s",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "clamp(16px, 1.4vw, 17px)",
                        fontWeight: 600,
                        lineHeight: 1.4,
                      }}
                    >
                      <span style={{ minWidth: 0 }}>{faq.q}</span>
                      <span
                        aria-hidden="true"
                        style={{
                          color: isOpen ? "var(--brand-light)" : "var(--text-gray-400)",
                          display: "flex",
                          flexShrink: 0,
                        }}
                      >
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: customEase }}
                        style={{ overflow: "hidden" }}
                      >
                        <p
                          style={{
                            paddingBottom: "22px",
                            fontSize: "15px",
                            lineHeight: 1.7,
                            color: "var(--text-gray-300)",
                            maxWidth: "68ch",
                          }}
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
