"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiSearch, FiArrowRight, FiMessageCircle } from "react-icons/fi";
import { FaWrench, FaTint, FaCogs, FaTags, FaShower, FaClipboardList, FaSearch, FaTruckLoading } from "react-icons/fa";
import { products as defaultProducts, type Product } from "@/constants/products";

const categories = [
  { id: "all", label: "All Products", icon: <FaWrench /> },
  { id: "filling", label: "Filling Machines", icon: <FaTint /> },
  { id: "capping", label: "Capping Machines", icon: <FaCogs /> },
  { id: "sealing", label: "Sealing Machines", icon: <FaTags /> },
  { id: "washing", label: "Washing Machines", icon: <FaShower /> },
  { id: "labeling", label: "Labeling Machines", icon: <FaClipboardList /> },
  { id: "material-handling", label: "Conveyors & Inspection", icon: <FaTruckLoading /> },
  { id: "spare-parts", label: "Spare Parts", icon: <FaCogs /> },
];

export default function ProductsClient({
  initialProducts = defaultProducts,
}: {
  initialProducts?: Product[];
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (categories.some((c) => c.id === hash)) {
        setActiveCategory(hash);
      }
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const filtered = initialProducts.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* Light Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">Products</span>
          </div>
          <p className="eyebrow">Complete Machinery &amp; OEM Spares Catalog</p>
          <h1>Our Product Range</h1>
          <p className="muted" style={{ maxWidth: "660px", fontSize: "1.05rem", marginBottom: 0 }}>
            Complete bottle packaging machinery &amp; spare parts — liquid &amp; powder filling, ROPP &amp; screw capping, induction sealing, washing, labeling, elevators, inspection tables and CNC spare assemblies.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ background: "#ffffff", padding: "20px 0", borderBottom: "1px solid var(--line)", position: "sticky", top: "var(--header-h)", zIndex: 40 }}>
        <div className="container">
          <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ position: "relative", flex: "1 1 240px" }}>
              <FiSearch style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} size={16} />
              <input
                type="text"
                placeholder="Search machines, heads, or spare parts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{ paddingLeft: "44px" }}
              />
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`chip ${activeCategory === cat.id ? "is-active" : ""}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section section--alt">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", flexWrap: "wrap", gap: "12px" }}>
            <p className="muted" style={{ margin: 0, fontSize: "0.92rem" }}>
              Showing <strong style={{ color: "var(--ink)" }}>{filtered.length}</strong> machines &amp; assemblies
            </p>
            {activeCategory !== "all" && (
              <span style={{ color: "var(--green)", fontWeight: 700, fontSize: "0.9rem" }}>
                {categories.find((c) => c.id === activeCategory)?.label}
              </span>
            )}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px", background: "#ffffff", borderRadius: "var(--radius)", border: "1px solid var(--line)" }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px", color: "var(--green)", opacity: 0.5, display: "flex", justifyContent: "center" }}>
                <FaSearch />
              </div>
              <h3 style={{ color: "var(--ink)", marginBottom: "10px" }}>No Matching Machinery</h3>
              <p className="muted" style={{ maxWidth: "420px", margin: "0 auto 20px" }}>
                We couldn&apos;t find any products matching your current filters. Try resetting your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="btn btn--primary"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="pgrid">
              {filtered.map((product, i) => {
                const specEntries = Object.entries(product.specs)
                  .filter(([k, v]) => k !== "Price" && v !== "AS PER STANDARD")
                  .slice(0, 3);
                const numLabel = String(i + 1).padStart(2, "0");
                return (
                  <article key={product.id} className="pcard">
                    <Link
                      className="pcard__media"
                      href={`/products/${product.id}`}
                      aria-label={product.name}
                      style={{ background: "#ffffff" }}
                    >
                      <span className="pcard__tag">{product.badge || product.category}</span>
                      {product.price && (
                        <span
                          style={{
                            position: "absolute",
                            right: "14px",
                            bottom: "12px",
                            zIndex: 2,
                            padding: "4px 10px",
                            borderRadius: "8px",
                            background: "rgba(255,255,255,0.95)",
                            border: "1px solid var(--line)",
                            color: "var(--green)",
                            fontSize: "0.78rem",
                            fontWeight: 800,
                            boxShadow: "0 2px 8px rgba(11,23,18,0.08)",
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
                        style={{
                          objectFit: "contain",
                          padding: "16px",
                        }}
                      />
                    </Link>
                    <div className="pcard__body">
                      <p className="pcard__num">{numLabel}</p>
                      <h3>
                        <Link href={`/products/${product.id}`}>{product.name}</Link>
                      </h3>
                      <p style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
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
                          View specifications
                          <span>
                            <FiArrowRight className="icon" />
                          </span>
                        </Link>
                        <a
                          className="pcard__wa"
                          href={`https://wa.me/919725397262?text=${encodeURIComponent(
                            `Hello, I am interested in ${product.name}. Please share quotation and technical specifications.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Inquire on WhatsApp about ${product.name}`}
                        >
                          <FiMessageCircle size={15} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="sge-cta-wrap">
        <div className="container">
          <div className="sge-cta-card">
            <div>
              <p className="eyebrow" style={{ color: "#f59e0b" }}>
                Custom Engineering · Ahmedabad
              </p>
              <h2>Need a custom bottle packaging line?</h2>
              <p>
                We design and manufacture liquid filling, capping, washing, sealing and labeling machines tailored to your bottle dimensions, liquid viscosity and target BPH output.
              </p>
            </div>
            <div className="btn-row" style={{ flexShrink: 0 }}>
              <Link href="/contact" className="btn btn--primary">
                Request Custom Quote <FiArrowRight className="icon" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
