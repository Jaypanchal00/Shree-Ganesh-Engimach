"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { products } from "@/constants/products";

const filterTabs = [
  { id: "all", label: "Featured" },
  { id: "filling", label: "Filling" },
  { id: "capping", label: "Capping" },
  { id: "sealing", label: "Sealing" },
  { id: "washing", label: "Washing" },
  { id: "labeling", label: "Labeling" },
  { id: "material-handling", label: "Conveyors & Tables" },
  { id: "spare-parts", label: "Spare Parts" },
];

const categoryLabels: Record<string, string> = {
  filling: "Filling",
  capping: "Capping",
  sealing: "Sealing",
  washing: "Washing",
  labeling: "Labeling",
  "material-handling": "Line Handling",
  "spare-parts": "OEM Spares",
};

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const featuredIds = [
    "filling-1",
    "im-2855545201373",
    "im-2855586136191",
    "capping-1",
    "im-2855711243862",
    "im-2855586136288",
    "im-2855586156597",
    "im-2855711243573",
    "im-2855711240888",
  ];

  const featuredList = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const visibleItems =
    activeTab === "all"
      ? featuredList
      : products.filter((p) => p.category === activeTab).slice(0, 9);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Machinery catalog</p>
            <h2>Built for speed, accuracy &amp; round-the-clock production.</h2>
          </div>
          <div className="section-head__side">
            <p>
              Explore our complete range of {products.length} packaging machines, inspection tables, conveyors, and CNC spare assemblies.
            </p>
            <Link className="text-link" href="/products">
              View all {products.length} products <FiArrowRight className="icon" />
            </Link>
          </div>
        </div>

        <div className="filter" role="tablist" aria-label="Filter machinery by category">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`chip ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pgrid">
          {visibleItems.map((product, index) => {
            const specEntries = Object.entries(product.specs)
              .filter(([k, v]) => k !== "Price" && v !== "AS PER STANDARD")
              .slice(0, 4);
            const numLabel = String(index + 1).padStart(2, "0");
            const tag = categoryLabels[product.category] || product.badge || "Machinery";
            return (
              <article key={product.id} className="pcard">
                <Link className="pcard__media" href={`/products/${product.id}`} aria-label={product.name}>
                  <span className="pcard__tag">{tag}</span>
                  {product.price && (
                    <span
                      style={{
                        position: "absolute",
                        right: "12px",
                        bottom: "12px",
                        zIndex: 2,
                        padding: "4px 10px",
                        borderRadius: "6px",
                        background: "rgba(255,255,255,0.96)",
                        border: "1px solid var(--border)",
                        color: "var(--crimson)",
                        fontSize: "0.78rem",
                        fontWeight: 800,
                      }}
                    >
                      {product.price}
                    </span>
                  )}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 680px) 92vw, (max-width: 960px) 46vw, 380px"
                    style={{ objectFit: "contain", padding: "16px" }}
                  />
                </Link>

                <div className="pcard__body">
                  <p className="pcard__num">SGE-{numLabel}</p>
                  <h3>
                    <Link href={`/products/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {product.description}
                  </p>

                  {specEntries.length > 0 && (
                    <dl className="pcard__specs">
                      {specEntries.map(([k, v]) => (
                        <div key={k}>
                          <dt>{k.replace("Production ", "").replace("No. of ", "")}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="pcard__footer">
                    <Link className="pcard__link" href={`/products/${product.id}`}>
                      View Specifications
                      <span>
                        <FiArrowRight className="icon" />
                      </span>
                    </Link>
                    <a
                      className="pcard__wa"
                      href={`https://wa.me/919725397262?text=Hello%2C%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${product.name} on WhatsApp`}
                    >
                      <FaWhatsapp size={18} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
