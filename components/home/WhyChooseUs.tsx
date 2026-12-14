import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCpu, FiShield, FiSliders, FiCheckCircle, FiTool, FiTruck } from "react-icons/fi";

const pillars = [
  {
    icon: <FiCpu className="icon" />,
    title: "12 In-House CNC Centers",
    desc: "Every shaft, star wheel, Geneva cam and capping head is machined in-house to micron tolerances.",
  },
  {
    icon: <FiShield className="icon" />,
    title: "SS 304 & SS 316L Grade",
    desc: "Corrosion-resistant, hygienic contact parts designed for pharma, beverage, food and chemical lines.",
  },
  {
    icon: <FiSliders className="icon" />,
    title: "Custom Bottle & Cap Tooling",
    desc: "Tailored change parts for round, square, oval and flat bottles across PET, HDPE and glass.",
  },
  {
    icon: <FiCheckCircle className="icon" />,
    title: "5-Stage Pre-Dispatch Trials",
    desc: "Full BPH speed, fill-volume accuracy and endurance testing before any machine leaves our floor.",
  },
  {
    icon: <FiTool className="icon" />,
    title: "Ready OEM Spare Stock",
    desc: "Immediate availability of ROPP heads, screw chucks, magnetic heads and volumetric syringes.",
  },
  {
    icon: <FiTruck className="icon" />,
    title: "All-India Commissioning",
    desc: "Safe wooden crating from Ahmedabad with on-site installation and operator training.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Single Ahmedabad works</p>
            <h2>One focused manufacturing plant. Complete quality control.</h2>
          </div>
          <div className="section-head__side">
            <p>
              All design, machining, fabrication and testing happen at our single Odhav factory in Ahmedabad — no subcontracted guesswork.
            </p>
            <Link className="text-link" href="/infrastructure">
              Tour our infrastructure <FiArrowRight className="icon" />
            </Link>
          </div>
        </div>

        <div className="sge-why-grid">
          {/* Left: Single Ahmedabad Plant Card */}
          <div className="sge-plant-card">
            <div className="sge-plant-card__img">
              <Image
                src="/Factory1.jpeg"
                alt="Shree Ganesh Engimach manufacturing plant at Rameshwar Industrial Estate, Odhav, Ahmedabad"
                fill
                sizes="(max-width: 960px) 92vw, 460px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="sge-plant-card__body">
              <p className="eyebrow eyebrow--sm" style={{ color: "#f59e0b" }}>
                Single Manufacturing Unit
              </p>
              <h3 style={{ color: "#ffffff", fontSize: "1.25rem", marginBottom: "8px" }}>
                Rameshwar Ind. Estate, Odhav, Ahmedabad
              </h3>
              <p style={{ color: "var(--on-dark-muted)", fontSize: "0.9rem", marginBottom: "18px" }}>
                Shed No 22/A, Near Jay Chemical, Odhav, Ahmedabad – 382415, Gujarat. Visit us for live machine trials and inspection.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", paddingTop: "14px", borderTop: "1px solid var(--border-dark)" }}>
                <div>
                  <strong style={{ display: "block", fontSize: "1.3rem", fontFamily: "var(--font-head)", color: "#ffffff" }}>Odhav Works</strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--on-dark-muted)" }}>Single Integrated Unit</span>
                </div>
                <div>
                  <strong style={{ display: "block", fontSize: "1.3rem", fontFamily: "var(--font-head)", color: "#ffffff" }}>10-Member</strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--on-dark-muted)" }}>Engineers &amp; Technicians</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 6 Engineering Pillar Cards */}
          <div className="sge-why-cards">
            {pillars.map((p) => (
              <div key={p.title} className="sge-why-card">
                <span className="sge-why-card__icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
