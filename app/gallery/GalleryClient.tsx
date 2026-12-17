"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiX, FiArrowLeft, FiArrowRight, FiMaximize2 } from "react-icons/fi";
import {
  DEFAULT_GALLERY_ITEMS,
  type GalleryItemRecord,
} from "@/lib/gallery-defaults";

const defaultCategories = ["All", "Factory & Works", "Machinery", "Spare Parts"];

export default function GalleryClient({
  initialItems = DEFAULT_GALLERY_ITEMS,
}: {
  initialItems?: GalleryItemRecord[];
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = Array.from(
    new Set([
      ...defaultCategories,
      ...initialItems.map((it) => it.category).filter(Boolean),
    ])
  );

  const filtered = initialItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const closeLightbox = () => setLightboxIndex(null);
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null || i === 0 ? filtered.length - 1 : i - 1
      ),
    [filtered.length]
  );
  const next = useCallback(
    () =>
      setLightboxIndex((i) => (i === null ? 0 : (i + 1) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, prev, next]);

  return (
    <>
      {/* Light Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">Gallery</span>
          </div>
          <p className="eyebrow">Odhav, Ahmedabad · Visual Showcase</p>
          <h1>Workshop, Machinery &amp; CNC Spares Gallery</h1>
          <p className="muted" style={{ maxWidth: "600px", fontSize: "1.05rem", marginBottom: 0 }}>
            Every photo shows our single Odhav manufacturing unit, bottle packaging machines built in-house, and precision-machined spare components.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section
        style={{
          background: "#ffffff",
          padding: "18px 0",
          borderBottom: "1px solid var(--border)",
          position: "sticky",
          top: "var(--header-h)",
          zIndex: 40,
          boxShadow: "0 4px 18px rgba(8, 21, 40, 0.04)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`chip ${activeCategory === cat ? "is-active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span style={{ fontSize: "0.84rem", color: "var(--muted)", fontWeight: 600 }}>
            Showing {filtered.length} unique photos
          </span>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section section--tinted">
        <div className="container">
          <div className="pgrid">
            {filtered.map((item, i) => (
              <article
                key={item.id}
                className="pcard"
                onClick={() => setLightboxIndex(i)}
                style={{ cursor: "pointer" }}
              >
                <div
                  className="pcard__media"
                  style={{
                    background:
                      item.src === "/Factory1.jpeg" || item.src === "/Factory4.jpeg"
                        ? "#0d1b2f"
                        : "#ffffff",
                  }}
                >
                  <span className="pcard__tag">{item.category}</span>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "14px",
                      bottom: "12px",
                      zIndex: 2,
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "rgba(14, 34, 61, 0.86)",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <FiMaximize2 size={14} />
                  </span>
                  <Image
                    src={encodeURI(item.src)}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 680px) 92vw, (max-width: 960px) 46vw, 380px"
                    style={{
                      objectFit: "contain",
                      padding: item.src.startsWith("/Factory") ? "0px" : "12px",
                    }}
                    loading="lazy"
                  />
                </div>
                <div className="pcard__body" style={{ padding: "18px 20px" }}>
                  <p className="pcard__num">PHOTO {String(i + 1).padStart(2, "0")}</p>
                  <h3 style={{ margin: 0, fontSize: "1.02rem", color: "var(--navy)" }}>
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIndex].title}
        >
          <div
            style={{
              position: "relative",
              maxWidth: "min(920px, 94vw)",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "14px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Lightbox Header Bar with Clear Close Button */}
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#f59e0b",
                    marginBottom: "2px",
                  }}
                >
                  {filtered[lightboxIndex].category} · {lightboxIndex + 1} /{" "}
                  {filtered.length}
                </span>
                <div
                  style={{
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    lineHeight: 1.3,
                  }}
                >
                  {filtered[lightboxIndex].title}
                </div>
              </div>

              <button
                type="button"
                aria-label="Close image preview"
                onClick={closeLightbox}
                style={{
                  flex: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  height: "42px",
                  padding: "0 16px",
                  background: "#ffffff",
                  color: "#0e223d",
                  border: "2px solid #ffffff",
                  borderRadius: "999px",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
                  cursor: "pointer",
                }}
              >
                <FiX size={18} />
                <span>Close</span>
              </button>
            </div>

            {/* Clean Image Frame */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "min(66vh, 540px)",
                background: "#ffffff",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5)",
              }}
            >
              <Image
                src={encodeURI(filtered[lightboxIndex].src)}
                alt={filtered[lightboxIndex].alt}
                fill
                sizes="90vw"
                style={{ objectFit: "contain", padding: "14px" }}
              />
            </div>

            {/* Prev / Next Navigation */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <button
                type="button"
                aria-label="Previous image"
                onClick={prev}
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "999px",
                  height: "44px",
                  padding: "0 18px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                }}
              >
                <FiArrowLeft size={18} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={next}
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "999px",
                  height: "44px",
                  padding: "0 18px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                }}
              >
                <span>Next</span>
                <FiArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
