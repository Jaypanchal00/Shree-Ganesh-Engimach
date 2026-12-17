"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiCheck, FiMessageSquare, FiSettings, FiActivity, FiShield, FiDownload } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Product } from "@/constants/products";

export default function ProductDetailClient({ product }: { product: Product }) {
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeImage, setActiveImage] = useState(gallery[0]);

  useEffect(() => {
    fetch("/api/analytics/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: product.id,
        productName: product.name,
        category: product.category,
      }),
    }).catch(() => {});
  }, [product.id, product.name, product.category]);

  const specEntries = Object.entries(product.specs).filter(([, v]) => v && v !== "AS PER STANDARD");

  return (
    <>
      {/* Light Breadcrumb Strip */}
      <section style={{ background: "var(--bg-alt)", padding: "20px 0", borderBottom: "1px solid var(--line)" }}>
        <div className="container">
          <div className="crumbs" style={{ marginBottom: "10px" }}>
            <Link href="/">Home</Link>
            <span>›</span>
            <Link href="/products">Products</Link>
            <span>›</span>
            <span aria-current="page">{product.name}</span>
          </div>
          <Link href="/products" className="text-link" style={{ fontSize: "0.92rem" }}>
            <FiArrowLeft /> Back to Products
          </Link>
        </div>
      </section>

      {/* Main Product Info */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="container">
          <div className="product-detail-grid" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "clamp(32px, 5vw, 64px)", alignItems: "start" }}>
            {/* Left: Image & Multi-Photo Gallery */}
            <div className="product-detail-image-sticky" style={{ position: "sticky", top: "calc(var(--header-h) + 24px)" }}>
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "var(--radius)",
                  padding: "28px",
                  border: "1px solid var(--line)",
                  boxShadow: "var(--shadow)",
                  position: "relative",
                  aspectRatio: "1 / 0.88",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  sizes="(max-width: 960px) 92vw, 560px"
                  style={{ objectFit: "contain", padding: "20px" }}
                  priority
                />
                {product.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: "16px",
                      left: "16px",
                      background: "var(--ink)",
                      color: "var(--gold)",
                      padding: "6px 14px",
                      borderRadius: "999px",
                      fontSize: "0.74rem",
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      zIndex: 2,
                    }}
                  >
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Thumbnail Strip when multiple IndiaMART photos exist */}
              {gallery.length > 1 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(72px, 1fr))",
                    gap: "10px",
                    marginTop: "12px",
                  }}
                >
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={imgUrl + idx}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      style={{
                        position: "relative",
                        aspectRatio: "1",
                        borderRadius: "10px",
                        border: activeImage === imgUrl ? "2px solid var(--crimson)" : "1px solid var(--line)",
                        background: "#ffffff",
                        overflow: "hidden",
                        padding: "4px",
                      }}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        fill
                        sizes="90px"
                        style={{ objectFit: "contain", padding: "4px" }}
                      />
                    </button>
                  ))}
                </div>
              )}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginTop: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "var(--bg-alt)", borderRadius: "12px", border: "1px solid var(--line)" }}>
                  <FiShield size={22} style={{ color: "var(--crimson)", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.86rem", fontWeight: 800, color: "var(--ink)" }}>1 Year Warranty</div>
                    <div style={{ fontSize: "0.76rem", color: "var(--muted)" }}>Precision OEM support</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "var(--bg-alt)", borderRadius: "12px", border: "1px solid var(--line)" }}>
                  <FiSettings size={22} style={{ color: "var(--crimson)", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.86rem", fontWeight: 800, color: "var(--ink)" }}>Pan-India Service</div>
                    <div style={{ fontSize: "0.76rem", color: "var(--muted)" }}>Installation &amp; training</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Details */}
            <div>
              <p className="eyebrow">{product.category.replace("-", " ")}</p>
              <h1 style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.7rem)", color: "var(--ink)", marginBottom: "14px", lineHeight: 1.1 }}>
                {product.name}
              </h1>

              {product.price && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "baseline",
                    gap: "10px",
                    padding: "10px 18px",
                    borderRadius: "10px",
                    background: "rgba(14, 34, 61, 0.05)",
                    border: "1px solid rgba(200, 30, 43, 0.25)",
                    marginBottom: "20px",
                  }}
                >
                  <span style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)" }}>
                    Approx. Price
                  </span>
                  <strong style={{ fontSize: "1.25rem", color: "var(--crimson)", fontFamily: "var(--font-head)" }}>
                    {product.price}
                  </strong>
                </div>
              )}

              <p style={{ fontSize: "1.04rem", color: "var(--muted)", lineHeight: 1.75, marginBottom: "28px" }}>
                {product.longDescription || product.description}
              </p>

              {/* Technical Specifications */}
              {specEntries.length > 0 && (
                <div style={{ marginBottom: "32px" }}>
                  <h2 style={{ fontSize: "1.2rem", color: "var(--ink)", marginBottom: "14px" }}>
                    Technical Specifications
                  </h2>
                  <div style={{ border: "1px solid var(--line)", borderRadius: "12px", overflow: "hidden" }}>
                    {specEntries.map(([key, val], idx) => (
                      <div
                        key={key}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1.2fr",
                          gap: "12px",
                          padding: "12px 16px",
                          background: idx % 2 === 0 ? "#ffffff" : "var(--bg-alt)",
                          borderBottom: idx === specEntries.length - 1 ? "none" : "1px solid var(--line)",
                        }}
                      >
                        <div style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 700 }}>{key}</div>
                        <div style={{ fontSize: "0.92rem", color: "var(--ink)", fontWeight: 800 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features */}
              {product.features && product.features.length > 0 && (
                <div style={{ marginBottom: "32px" }}>
                  <h3 style={{ fontSize: "1.15rem", color: "var(--ink)", fontWeight: 700, marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <FiActivity style={{ color: "var(--crimson)" }} /> Key Highlights
                  </h3>
                  <div style={{ display: "grid", gap: "10px" }}>
                    {product.features.map((feat, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                        <FiCheck style={{ color: "var(--crimson)", flexShrink: 0, marginTop: "4px" }} />
                        <span style={{ color: "var(--muted)", fontSize: "0.94rem" }}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Industries */}
              {product.industries && product.industries.length > 0 && (
                <div style={{ marginBottom: "32px" }}>
                  <div style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)", marginBottom: "10px" }}>
                    Suitable Industries
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {product.industries.map((ind) => (
                      <span
                        key={ind}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "999px",
                          background: "var(--bg-alt)",
                          border: "1px solid var(--line)",
                          fontSize: "0.84rem",
                          fontWeight: 700,
                          color: "var(--ink)",
                        }}
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Dark CTA Card */}
              <div style={{ padding: "24px", borderRadius: "var(--radius)", background: "var(--ink)", color: "#ffffff", display: "grid", gap: "14px" }}>
                <div>
                  <p className="eyebrow eyebrow--sm" style={{ color: "var(--gold)", marginBottom: "4px" }}>Get best quotation</p>
                  <strong style={{ fontFamily: "var(--font-head)", fontSize: "1.12rem" }}>
                    Interested in {product.name}?
                  </strong>
                  <p style={{ margin: "6px 0 0", color: "var(--on-dark-muted)", fontSize: "0.9rem" }}>
                    Share your bottle size and target BPH speed for an exact machine specification and quote.
                  </p>
                </div>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <Link href="/contact" className="btn btn--primary" style={{ flex: 1 }}>
                    <FiMessageSquare className="icon" /> Get Price Quote
                  </Link>
                  <a
                    href={`https://wa.me/919725397262?text=Hello%2C%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--wa"
                    style={{ flex: 1 }}
                  >
                    <FaWhatsapp className="icon" /> Chat on WhatsApp
                  </a>
                </div>
                <a
                  href={`/api/brochure/${product.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "11px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    background: "rgba(255, 255, 255, 0.08)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                  }}
                >
                  <FiDownload size={16} /> Download Technical Spec Sheet (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
