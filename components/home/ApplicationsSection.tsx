import Link from "next/link";
import { FiArrowRight, FiDroplet, FiShield, FiLayers, FiPackage } from "react-icons/fi";

const sectors = [
  {
    code: "01",
    title: "Beverages & Mineral Water",
    description:
      "High-speed rotary rinsing, multi-head liquid filling and wrap-around labeling lines engineered for continuous bottling plants.",
    tags: ["PET", "Glass", "RO Water", "Juices", "Soda"],
    href: "/products#washing",
    icon: FiDroplet,
  },
  {
    code: "02",
    title: "Pharmaceuticals & Syrups",
    description:
      "GMP-grade SS 316L contact surfaces with precision volumetric dosing, ROPP aluminium capping and tamper-evident foil induction sealing.",
    tags: ["SS 316L", "Amber Glass", "ROPP Caps", "Oral Liquids", "Tonics"],
    href: "/products#sealing",
    icon: FiShield,
  },
  {
    code: "03",
    title: "Food, Edible Oil & Dairy",
    description:
      "Heavy-duty piston fillers and automatic screw cap closing machines built for viscous oils, ghee, honey, sauces and dairy drinks.",
    tags: ["HDPE", "Glass", "Edible Oil", "Honey", "Sauces"],
    href: "/products/filling-2",
    icon: FiLayers,
  },
  {
    code: "04",
    title: "Liquor, Cosmetics & Agro",
    description:
      "Custom star wheels, rotary ROPP capping and dual front-back servo labeling for flat, oval and specialty glass or chemical containers.",
    tags: ["Flat / Oval", "Glass", "HDPE", "Spirits", "Lubricants"],
    href: "/products/capping-1",
    icon: FiPackage,
  },
];

export default function ApplicationsSection() {
  return (
    <section className="section" id="applications">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Industries &amp; Container Matrix</p>
            <h2>Configured for your liquid viscosity and container geometry.</h2>
          </div>
          <div className="section-head__side">
            <p>
              From free-flowing mineral water to thick syrups, edible oils and corrosive agro-chemicals — each machine is tuned to your bottle material and neck profile.
            </p>
            <Link className="text-link" href="/products">
              Explore all 53 machines &amp; spares <FiArrowRight className="icon" />
            </Link>
          </div>
        </div>

        <div className="sge-sector-grid">
          {sectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <Link className="sge-sector-card" href={sector.href} key={sector.code}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "14px",
                  }}
                >
                  <div className="sge-sector-card__icon">
                    <Icon size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: "var(--muted)",
                    }}
                  >
                    SECTOR {sector.code}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.08rem", marginBottom: "8px", color: "var(--navy)" }}>
                  {sector.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.55, margin: 0 }}>
                  {sector.description}
                </p>
                <div className="sge-sector-tags">
                  {sector.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
