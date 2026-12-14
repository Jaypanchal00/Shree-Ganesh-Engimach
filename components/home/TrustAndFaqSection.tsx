"use client";

import { useState } from "react";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight, FiArrowRight, FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Production Manager · Pharma Liquids Plant",
    quote:
      "We installed Shree Ganesh Engimach's Automatic Liquid Filling and Rotary ROPP Capping machines on our syrup line. Accuracy stays within ±0.5% across 8-hour shifts and changeovers take minutes.",
  },
  {
    name: "Priya Sharma",
    role: "Operations Head · Beverage Bottling Unit",
    quote:
      "Their rotary bottle washing and wrap-around labeling line transformed our output. Every stainless steel contact surface is cleanly finished and their Odhav technical team commissioned everything on schedule.",
  },
  {
    name: "Mohammed Ali",
    role: "Director · Edible Oil Packaging",
    quote:
      "The Volumetric Piston Filler and Induction Cap Sealer eliminated leakage complaints across our 1L and 5L HDPE containers. Rock-solid mechanical build with reliable torque control.",
  },
  {
    name: "Sunita Patel",
    role: "Plant Engineer · Cosmetics & Personal Care",
    quote:
      "We regularly source custom Nylon star wheels and hardened capping heads from Shree Ganesh Engimach. Micron-level CNC tolerances keep our lines running smoothly without bottle scuffing.",
  },
];

const faqs = [
  {
    q: "Where is Shree Ganesh Engimach's manufacturing factory located?",
    a: "We operate from our single, integrated manufacturing unit at Shed No 22/A, Rameshwar Industrial Estate, Near Jay Chemical, Odhav, Ahmedabad – 382415, Gujarat, India. All machining, assembly and factory testing happen under one roof here.",
  },
  {
    q: "What bottle packaging machinery do you manufacture?",
    a: "We manufacture Automatic Liquid Filling Machines, Volumetric Piston Fillers, Rotary ROPP Capping Machines, Screw & Inline Capping Machines, Induction Cap Sealers, Rotary Bottle Washing Machines, Wrap-Around & Front-Back Labelers, Conveyors/Turntables, and CNC spare parts.",
  },
  {
    q: "Can you customize machines for my specific bottle size and BPH speed?",
    a: "Yes. Share your container material (PET, Glass, HDPE), neck diameter, fill volume (ml/litre), liquid viscosity and target Bottles Per Hour (BPH) — we custom-machine star wheels, nozzles and capping heads to match.",
  },
  {
    q: "Do you supply spare parts like ROPP capping heads and star wheels separately?",
    a: "Yes. We keep ready stock and custom-manufacture ROPP capping heads, magnetic & screw capping heads, nylon/SS 304 star wheels, worm screws, sealing jaws and change parts for nationwide dispatch.",
  },
  {
    q: "How do I request a quotation and arrange installation support?",
    a: "Click Get a Quote or message us on WhatsApp at +91 97253 97262 (or email shreeganeshengimach@gmail.com). We provide complete line layouts, factory acceptance trials in Ahmedabad, and pan-India commissioning support.",
  },
];

export default function TrustAndFaqSection() {
  const [idx, setIdx] = useState(0);
  const current = testimonials[idx];

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="sge-trust-faq">
          {/* Left: Client Proof & Testimonial Switcher */}
          <div>
            <p className="eyebrow">Client Feedback &amp; Proven Reliability</p>
            <h2 style={{ fontSize: "clamp(1.65rem, 2.8vw, 2.2rem)", marginBottom: "18px" }}>
              Built for consistent daily bottling &amp; packaging output.
            </h2>

            <div className="sge-quote-card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "14px",
                }}
              >
                <div style={{ display: "flex", gap: "4px", color: "#f59e0b" }}>
                  {[...Array(5)].map((_, s) => (
                    <FiStar key={s} size={16} fill="#f59e0b" />
                  ))}
                </div>
                <span style={{ fontSize: "0.78rem", opacity: 0.72 }}>
                  0{idx + 1} / 0{testimonials.length}
                </span>
              </div>

              <blockquote
                style={{
                  margin: "0 0 18px",
                  fontSize: "1.02rem",
                  lineHeight: 1.65,
                  color: "rgba(255, 255, 255, 0.94)",
                }}
              >
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                  paddingTop: "14px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.14)",
                }}
              >
                <div>
                  <strong style={{ display: "block", fontSize: "0.96rem", color: "#ffffff" }}>
                    {current.name}
                  </strong>
                  <span style={{ fontSize: "0.82rem", color: "rgba(255, 255, 255, 0.72)" }}>
                    {current.role}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    aria-label="Previous client review"
                    onClick={prev}
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                      background: "rgba(255, 255, 255, 0.08)",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                    }}
                  >
                    <FiChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next client review"
                    onClick={next}
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                      background: "rgba(255, 255, 255, 0.08)",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                    }}
                  >
                    <FiChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact">
                Talk to our engineering team <FiArrowRight className="icon" />
              </Link>
            </div>
          </div>

          {/* Right: Technical & Ordering FAQs */}
          <div>
            <p className="eyebrow">Frequently Asked Questions</p>
            <h2 style={{ fontSize: "clamp(1.65rem, 2.8vw, 2.2rem)", marginBottom: "18px" }}>
              Answers before you request a quote.
            </h2>

            <div className="faq__list">
              {faqs.map((item, i) => (
                <details className="faq__item" key={item.q} open={i === 0}>
                  <summary>
                    <span>{item.q}</span>
                    <span className="faq__plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
