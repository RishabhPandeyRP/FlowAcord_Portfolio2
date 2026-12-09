"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible, StaggerContainer, StaggerItem, customEase } from "./MotionWrappers";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do we have to replace Tally or our existing software?",
      a: "No. FLOWACORD's core differentiator is: 'Keep Tally. Keep what works. Add what you're missing.' You do not need to replace your accounting software, retrain your accountants, or risk data migration errors. Flowacord acts as an intelligent layer that connects with your supported Tally systems and brings real-time data to your sales, operations, and leadership teams.",
    },
    {
      q: "What is the relationship between Flowacord, FlowBiz, and FlowHRMS?",
      a: "Flowacord is the company behind both products. FlowBiz puts your TallyPrime books online: live reports, bill-by-bill receivables, WhatsApp and email payment reminders, and entries that post back into Tally within seconds. FlowHRMS is a phone-first HR system for attendance, leave, field visits, tasks with proof and payroll inputs. Use either one on its own, or both.",
    },
    {
      q: "How does WhatsApp automation work for our business?",
      a: "FlowBiz sends payment reminders to customers who owe you by WhatsApp and email, on a schedule you set. The tone steps up from friendly to firm to final, each reminder can carry a Razorpay payment link, and you get a morning digest of the day's collections. FlowHRMS uses WhatsApp to invite your staff.",
    },
    {
      q: "Can our on-ground sales representatives use Flowacord on mobile?",
      a: "Yes. In the FlowBiz phone app, your team sees parties, outstanding bills, reports and statements, records new entries, and logs sales visit check-ins. In FlowHRMS, field staff check in, log field visits in three taps and finish tasks with photo proof, and check-ins are saved when the network drops.",
    },
    {
      q: "How long does implementation take?",
      a: "Because you don't have to rip and replace existing software, initial deployment typically takes 48 hours to a few days. We start by solving your highest-friction problem first, connecting one system, automating one workflow, and building momentum from there.",
    },
    {
      q: "Can Flowacord accommodate our company's unique workflows?",
      a: "Yes. 'Your Business, Your Way.' We build custom modules tailored to your operational reality — whether you need special multi-level discount approval chains, custom production job-cards, or branch-wise commission tracking.",
    },
    {
      q: "How is our sensitive financial and customer data secured?",
      a: "Each person sees only what you allow. In FlowBiz, you choose which companies and sections your accountant, partners and managers can see, and data is encrypted in transit and at rest. In FlowHRMS, managers see only their own team, nobody can approve their own request, and important changes go into an activity log that cannot be edited.",
    },
    {
      q: "How do we get started with Flowacord?",
      a: "Schedule an executive consultation with our solutions team. We will review your current systems (Tally, spreadsheets, WhatsApp), map out your immediate bottlenecks, and demonstrate how Flowacord connects your operations in days.",
    },
  ];

  return (
    <section id="faq" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            FREQUENT QUESTIONS
          </div>
          <h2 className="section-title section-title-center">
            Frequently asked questions.
          </h2>
        </FadeInWhenVisible>

        {/* Accordion Container */}
        <StaggerContainer staggerDelay={0.08} amount={0.2} style={{ maxWidth: "840px", margin: "0 auto" }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem key={idx}>
                <div
                  style={{
                    backgroundColor: isOpen ? "rgba(17, 15, 43, 0.7)" : "transparent",
                    borderRadius: "14px",
                    border: isOpen ? "1px solid rgba(159, 142, 244, 0.2)" : "1px solid transparent",
                    borderBottom: isOpen ? "1px solid rgba(159, 142, 244, 0.2)" : "1px solid rgba(159, 142, 244, 0.1)",
                    padding: "0 24px",
                    marginBottom: "8px",
                    transition: "all 0.25s ease",
                  }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "22px 0",
                      textAlign: "left",
                      color: isOpen ? "#FFFFFF" : "var(--text-gray-100)",
                      transition: "color 0.2s",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "12px",
                          color: "var(--brand-secondary)",
                          fontWeight: 700,
                          letterSpacing: "0.04em",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span style={{ fontSize: "17px", fontWeight: 600 }}>
                        {faq.q}
                      </span>
                    </div>

                    <div
                      style={{
                        color: isOpen ? "var(--brand-light)" : "var(--text-gray-400)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginLeft: "16px",
                      }}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: customEase }}
                        style={{ overflow: "hidden" }}
                      >
                        <p
                          style={{
                            paddingBottom: "24px",
                            fontSize: "14px",
                            lineHeight: "1.75",
                            color: "var(--text-gray-300)",
                            paddingLeft: "42px",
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
