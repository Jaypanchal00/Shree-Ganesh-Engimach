"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCheck } from "react-icons/fi";

const stages = [
  {
    num: "01",
    short: "Wash & Rinse",
    title: "Rotary Bottle Washing & Rinsing",
    subtitle: "High-pressure water & air-jet cleaning before filling",
    img: "/im-products/im-2855586136288-1.jpeg",
    href: "/products#washing",
    points: [
      "Up to 100 BPM for glass, PET & HDPE bottles",
      "SS 316L contact zones for food & pharma compliance",
      "Synchronized star-wheel transfer to filling station",
    ],
  },
  {
    num: "02",
    short: "Fill & Dose",
    title: "Servo & Volumetric Filling",
    subtitle: "Precision liquid & dry powder dosing with ±0.5% accuracy",
    img: "/im-products/im-2855545201373-1.png",
    href: "/products#filling",
    points: [
      "No-bottle no-fill safety sensors & anti-drip nozzles",
      "Handles water, syrups, edible oil, viscous pastes & powders",
      "PLC + HMI touchscreen volume and speed adjustment",
    ],
  },
  {
    num: "03",
    short: "Cap & Torque",
    title: "ROPP & Screw Cap Closing",
    subtitle: "Consistent sealing for aluminium ROPP & plastic screw caps",
    img: "/im-products/im-2855711243673-1.jpeg",
    href: "/products#capping",
    points: [
      "Single-head inline & multi-head rotary turret options",
      "Auto cap sorting vibratory bowl or elevator feeder",
      "Adjustable torque control prevents leaks or cap damage",
    ],
  },
  {
    num: "04",
    short: "Foil Seal",
    title: "Electromagnetic Induction Sealing",
    subtitle: "Tamper-evident, hermetic foil bonding without contact",
    img: "/im-products/im-2855711243862-1.jpg",
    href: "/products#sealing",
    points: [
      "Seals 50 to 300 bottles/min inline on existing conveyors",
      "Extends shelf life & prevents leakage during transit",
      "Digital microprocessor power control for 15–120 mm caps",
    ],
  },
  {
    num: "05",
    short: "Label & Inspect",
    title: "Sticker Labeling & Visual Inspection",
    subtitle: "Wrap-around, front-back labeling & pharma inspection tables",
    img: "/im-products/im-2855711243973-1.jpg",
    href: "/products#labeling",
    points: [
      "±0.5 mm servo registration for round, flat & oval bottles",
      "Double-sided simultaneous label application",
      "SS visual inspection tables for final batch verification",
    ],
  },
];

export default function TurnkeyLineFlow() {
  const [active, setActive] = useState(1);
  const stage = stages[active];

  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Turnkey bottling workflow</p>
            <h2>From empty bottle to dispatch-ready pack.</h2>
          </div>
          <div className="section-head__side">
            <p>
              Select any stage of your packaging line to see how Shree Ganesh Engimach machines work together seamlessly.
            </p>
          </div>
        </div>

        {/* 5-Stage Horizontal Selector */}
        <div className="sge-flow-bar" role="tablist" aria-label="Bottling line stages">
          {stages.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              role="tab"
              aria-selected={active === idx}
              className={`sge-flow-step ${active === idx ? "is-active" : ""}`}
              onClick={() => setActive(idx)}
            >
              <span className="sge-flow-step__num">STAGE {s.num}</span>
              <strong>{s.short}</strong>
              <span>{s.title}</span>
            </button>
          ))}
        </div>

        {/* Active Stage Detail Card */}
        <div className="sge-flow-detail">
          <div className="sge-flow-detail__media">
            <Image
              src={stage.img}
              alt={stage.title}
              fill
              sizes="(max-width: 960px) 92vw, 480px"
              style={{ objectFit: "contain", padding: "18px" }}
            />
          </div>

          <div>
            <p className="eyebrow">Stage {stage.num} · Turnkey Station</p>
            <h3 style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)", color: "var(--navy)", marginBottom: "8px" }}>
              {stage.title}
            </h3>
            <p className="muted" style={{ marginBottom: "18px" }}>
              {stage.subtitle}
            </p>
            <ul style={{ display: "grid", gap: "10px", marginBottom: "24px" }}>
              {stage.points.map((pt) => (
                <li key={pt} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.94rem", color: "var(--text)" }}>
                  <FiCheck style={{ color: "var(--crimson)", flexShrink: 0, marginTop: "4px" }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <Link className="btn btn--primary" href={stage.href}>
                View {stage.short} Machines <FiArrowRight className="icon" />
              </Link>
              <Link className="btn btn--ghost" href="/contact">
                Plan Complete Line
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
