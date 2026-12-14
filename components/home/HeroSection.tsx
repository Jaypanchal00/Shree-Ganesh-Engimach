"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const showcaseMachines = [
  {
    key: "filling",
    tab: "Liquid Filling",
    tag: "Servo & Volumetric",
    name: "Automatic Four Head Liquid Filling Machine",
    spec: "40 – 100 BPM · ±0.5% Fill Accuracy · SS 316L",
    img: "/im-products/im-2855711244488-1.jpg",
    href: "/products/im-2855711244488",
  },
  {
    key: "capping",
    tab: "ROPP Capping",
    tag: "Rotary Sealing",
    name: "Automatic Four Head ROPP Cap Sealing Machine",
    spec: "40 – 100 BPM · Adjustable Torque · 3/4/6 Head",
    img: "/im-products/im-2855711243673-1.jpeg",
    href: "/products/im-2855711243673",
  },
  {
    key: "washing",
    tab: "Bottle Washing",
    tag: "Rotary Rinsing",
    name: "Glass & PET Bottle Washing Machine",
    spec: "Up to 100 BPM · Multi-Jet Spray · SS 316L",
    img: "/im-products/im-2855586136288-1.jpeg",
    href: "/products/im-2855586136288",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = showcaseMachines[activeIndex];

  return (
    <section className="sge-hero">
      <div className="container">
        <div className="sge-hero__grid">
          {/* Left Editorial Column */}
          <div>
            <span className="sge-hero__badge">
              <FiCheckCircle size={14} /> Packaging Machinery Manufacturer · Ahmedabad
            </span>
            <h1>
              Precision <span>Bottle Packaging</span> Lines Engineered to Perform.
            </h1>
            <p className="sge-hero__lead">
              <strong>Shree Ganesh Engimach</strong> designs and manufactures automatic liquid &amp; powder filling, ROPP &amp; screw capping, induction sealing, bottle washing, labeling machines and CNC-machined spare parts — all built under one roof at our Odhav, Ahmedabad works.
            </p>

            <div className="btn-row">
              <Link className="btn btn--primary btn--lg" href="/products">
                Explore All 53 Machines <FiArrowRight className="icon" />
              </Link>
              <Link className="btn btn--navy btn--lg" href="/contact">
                Request Quote
              </Link>
              <a
                className="btn btn--ghost btn--lg"
                href="https://wa.me/919725397262?text=Hello%2C%20I%20would%20like%20details%20about%20bottle%20packaging%20machinery."
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="icon" style={{ color: "#16a34a" }} /> WhatsApp
              </a>
            </div>

            <div className="sge-hero__metrics">
              <div className="sge-hero__metric">
                <strong>53</strong>
                <span>Machines &amp; Spares</span>
              </div>
              <div className="sge-hero__metric">
                <strong>SS 316L</strong>
                <span>Food &amp; Pharma Build</span>
              </div>
              <div className="sge-hero__metric">
                <strong>±0.5%</strong>
                <span>Fill Accuracy</span>
              </div>
              <div className="sge-hero__metric">
                <strong>Odhav</strong>
                <span>Ahmedabad Works</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Machine Preview Card */}
          <div className="sge-showcase">
            <div className="sge-showcase__tabs" role="tablist" aria-label="Featured machinery preview">
              {showcaseMachines.map((m, idx) => (
                <button
                  key={m.key}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  className={`sge-showcase__tab ${activeIndex === idx ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {m.tab}
                </button>
              ))}
            </div>

            <div className="sge-showcase__stage">
              <Image
                src={current.img}
                alt={current.name}
                fill
                sizes="(max-width: 960px) 92vw, 540px"
                style={{ objectFit: "contain", padding: "20px" }}
                priority
              />
            </div>

            <div className="sge-showcase__foot">
              <div>
                <small>{current.tag}</small>
                <strong>{current.name}</strong>
                <div style={{ fontSize: "0.8rem", color: "var(--on-dark-muted)", marginTop: "2px" }}>
                  {current.spec}
                </div>
              </div>
              <Link className="btn btn--primary btn--sm" href={current.href}>
                Specs <FiArrowRight className="icon" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
