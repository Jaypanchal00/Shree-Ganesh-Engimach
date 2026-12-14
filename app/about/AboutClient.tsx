"use client";
import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { FaAward, FaIndustry, FaHardHat, FaCogs, FaBullseye, FaLightbulb, FaGem, FaBuilding } from "react-icons/fa";

const companyFacts = [
  { label: "Nature of Business", value: "Manufacturer (Supplier of Services, Wholesale & Factory)" },
  { label: "Proprietor / CEO", value: "Panchal Rahul Kirtibhai (P Kirtibhai)" },
  { label: "Legal Status of Firm", value: "Proprietorship" },
  { label: "Total Number of Employees", value: "Upto 10 People" },
  { label: "GST No. & Registration Date", value: "24FGYPP3784D1ZQ (2024)" },
  { label: "Manufacturing Unit", value: "Shed No 22/A, Rameshwar Ind. Estate, Near Jay Chemical, Odhav, Ahmedabad – 382415" },
];

const achievements = [
  { icon: <FaAward />, title: "GST Verified", desc: "24FGYPP3784D1ZQ · Reg. 2024" },
  { icon: <FaIndustry />, title: "Odhav Works", desc: "Single Ahmedabad Unit" },
  { icon: <FaHardHat />, title: "Upto 10 People", desc: "Dedicated Team & Technicians" },
  { icon: <FaCogs />, title: "53 Machines", desc: "Machinery & CNC Spare Parts" },
];

export default function AboutClient() {
  return (
    <>
      {/* Light Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">About Us</span>
          </div>
          <p className="eyebrow">Shree Ganesh Engimach · Odhav, Ahmedabad</p>
          <h1>Manufacturer of Filling, Capping &amp; Packaging Machinery</h1>
          <p className="muted" style={{ maxWidth: "660px", fontSize: "1.05rem", marginBottom: 0 }}>
            Provides filling machine parts, filling machines, bottle washing machines, sealing machines, labeling machines &amp; stainless steel nozzles with effective and timely delivery.
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-custom">
          <div className="responsive-grid-900" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(28px, 4vw, 48px)", alignItems: "center" }}>
            <div>
              <span className="section-badge"><FaIndustry style={{ marginRight: "6px", color: "var(--secondary)" }} /> About Us</span>
              <h2 className="section-title">
                Shree Ganesh Engimach
                <br />
                <span style={{ color: "var(--secondary)" }}>Odhav, Ahmedabad</span>
              </h2>
              <div className="red-line" />
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "20px" }}>
                <strong>Shree Ganesh Engimach</strong> (also listed on IndiaMART alongside Shree Ganesh Pharmatech) is a Proprietorship manufacturing firm led by <strong>Panchal Rahul Kirtibhai</strong> at Rameshwar Industrial Estate, Odhav, Ahmedabad, Gujarat.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "32px" }}>
                Operating from our single manufacturing unit in Odhav with a dedicated team of upto 10 skilled people, we manufacture and supply bottle filling machines, ROPP &amp; screw capping machines, induction cap sealing machines, rotary bottle washing machines, sticker labeling machines, stainless steel nozzles, and precision CNC-machined spare parts.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  "Manufacturer, wholesale supplier & service provider",
                  "In-house CNC & turning capability for spare parts",
                  "Custom change parts: star plates, capping heads & syringes",
                  "Direct factory pricing & responsive support from Ahmedabad",
                ].map((pt, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <FiCheckCircle size={18} style={{ color: "var(--secondary)", flexShrink: 0 }} />
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div style={{ display: "grid", gap: "10px" }}>
                  <div style={{ width: "100%", height: "320px", background: "white", borderRadius: "24px", overflow: "hidden", border: "1px solid var(--border)", boxShadow: "0 10px 40px rgba(0,0,0,0.1)", position: "relative" }}>
                    <Image src="/Factory2.jpeg" alt="Machining Workshop" fill style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ width: "100%", height: "180px", background: "white", borderRadius: "24px", overflow: "hidden", border: "1px solid var(--border)", boxShadow: "0 10px 40px rgba(0,0,0,0.1)", position: "relative" }}>
                    <Image src="/New 5.jpeg" alt="Precision Machining" fill style={{ objectFit: "cover" }} />
                  </div>
                </div>
                <div style={{ display: "grid", gap: "10px", paddingTop: "30px" }}>
                  <div style={{ width: "100%", height: "180px", background: "#0d1b2f", borderRadius: "24px", overflow: "hidden", border: "1px solid var(--border)", boxShadow: "0 10px 40px rgba(0,0,0,0.1)", position: "relative" }}>
                    <Image src="/Factory1.jpeg" alt="Shree Ganesh Engimach Odhav Works" fill style={{ objectFit: "contain" }} />
                  </div>
                  <div style={{ width: "100%", height: "320px", background: "white", borderRadius: "24px", overflow: "hidden", border: "1px solid var(--border)", boxShadow: "0 10px 40px rgba(0,0,0,0.1)", position: "relative" }}>
                    <Image src="/Factory4.jpeg" alt="Workshop Floor" fill style={{ objectFit: "cover" }} />
                  </div>
                </div>
              </div>
              <div style={{ position: "absolute", bottom: "-20px", left: "-20px", background: "var(--secondary)", color: "white", padding: "20px 24px", borderRadius: "16px", boxShadow: "0 8px 30px rgba(200,30,43,0.3)" }}>
                <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: "2.1rem", lineHeight: 1 }}>53</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem" }}>Machines &amp;<br />CNC Spares</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section style={{ background: "var(--bg-secondary)", padding: "42px 0" }}>
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
            {achievements.map((ach, i) => (
              <div key={i} style={{ background: "white", borderRadius: "16px", padding: "28px 24px", textAlign: "center", border: "1px solid var(--border)", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: "2.3rem", marginBottom: "12px", color: "var(--secondary)" }}>{ach.icon}</div>
                <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: "1.35rem", color: "var(--primary)", marginBottom: "6px" }}>{ach.title}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{ach.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Company Factsheet (IndiaMART) */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "44px" }}>
            <span className="section-badge"><FaBuilding style={{ marginRight: "6px", color: "var(--secondary)" }} /> Verified Profile</span>
            <h2 className="section-title" style={{ textAlign: "center" }}>Company Factsheet</h2>
            <div className="red-line-center" />
          </div>

          <div style={{ maxWidth: "820px", margin: "0 auto", border: "1px solid var(--line)", borderRadius: "14px", overflow: "hidden" }}>
            {companyFacts.map((row, idx) => (
              <div
                key={row.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(180px, 0.42fr) 1fr",
                  gap: "16px",
                  padding: "16px 22px",
                  background: idx % 2 === 0 ? "#ffffff" : "var(--surface)",
                  borderBottom: idx === companyFacts.length - 1 ? "none" : "1px solid var(--line)",
                  alignItems: "center",
                }}
              >
                <strong style={{ fontSize: "0.9rem", color: "var(--muted)" }}>{row.label}</strong>
                <span style={{ fontSize: "0.96rem", fontWeight: 700, color: "var(--navy)" }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision & Commitment */}
      <section className="section-padding" style={{ background: "var(--bg-secondary)" }}>
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <span className="section-badge"><FaBullseye style={{ marginRight: "6px" }} /> Our Values</span>
            <h2 className="section-title" style={{ textAlign: "center" }}>How We Work</h2>
            <div className="red-line-center" />
          </div>
          <div className="responsive-grid-900" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "28px" }}>
            {[
              { icon: <FaBullseye />, title: "Effective & Timely Delivery", color: "var(--primary)", bg: "#ffffff", text: "Provide dependable filling machine parts, filling machines, bottle washing machines, sealing machines and labeling machines delivered on committed schedules." },
              { icon: <FaLightbulb />, title: "Custom Fitment & Spares", color: "var(--secondary)", bg: "#ffffff", text: "Accurate machining of ROPP capping heads, screw capping heads, star plates, stainless steel nozzles and volumetric syringes matched to your line." },
              { icon: <FaGem />, title: "Transparent Business", color: "#0e223d", bg: "#ffffff", text: "Direct manufacturer communication with Proprietor Panchal Rahul Kirtibhai, clear quotation pricing, and live inspection at our Odhav works." },
            ].map((item, i) => (
              <div key={i} style={{ background: item.bg, borderRadius: "20px", padding: "32px 26px", border: "1px solid var(--border)", textAlign: "center" }}>
                <div style={{ fontSize: "2.6rem", marginBottom: "18px", color: item.color }}>{item.icon}</div>
                <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.15rem", color: item.color, marginBottom: "14px" }}>{item.title}</h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, fontSize: "0.9rem", margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--primary)", padding: "52px 0", textAlign: "center" }}>
        <div className="container-custom">
          <h2 style={{ color: "white", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "2rem", marginBottom: "16px" }}>
            Discuss Your Packaging Machine Requirement
          </h2>
          <p style={{ color: "rgba(255,255,255,0.78)", marginBottom: "32px", maxWidth: "540px", margin: "0 auto 32px" }}>
            Connect directly with Shree Ganesh Engimach at Shed No 22/A, Rameshwar Ind. Estate, Odhav, Ahmedabad for specs and factory pricing.
          </p>
          <Link href="/contact" className="btn btn--primary">
            Contact Us Today <FiArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
