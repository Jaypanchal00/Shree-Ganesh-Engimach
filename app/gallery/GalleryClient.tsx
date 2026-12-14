"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiX, FiArrowLeft, FiArrowRight, FiMaximize2 } from "react-icons/fi";

const categories = ["All", "Factory & Works", "Machinery", "Spare Parts"];

const galleryData = [
  {
    id: "gal-1",
    src: "/Factory1.jpeg",
    alt: "Shree Ganesh Engimach Odhav manufacturing unit signboard Shed No 22",
    category: "Factory & Works",
    title: "Odhav Works — Unit 22 Signboard",
  },
  {
    id: "gal-2",
    src: "/Factory4.jpeg",
    alt: "In-house lathe and CNC machining shop floor at Odhav Ahmedabad",
    category: "Factory & Works",
    title: "In-House Machining & Lathe Shop",
  },
  {
    id: "gal-3",
    src: "/New 3.jpeg",
    alt: "Capping turret columns assembled on workshop floor",
    category: "Factory & Works",
    title: "Turret Column Assembly Floor",
  },
  {
    id: "gal-4",
    src: "/real-filling-machine.jpeg",
    alt: "Automatic multi-head liquid filling machine with PLC HMI",
    category: "Machinery",
    title: "Automatic Multi-Head Liquid Filling Machine",
  },
  {
    id: "gal-5",
    src: "/real-machine2.jpeg",
    alt: "Automatic single head bottle capping machine with vibratory bowl feeder",
    category: "Machinery",
    title: "Inline Screw Capping & Bowl Feeder",
  },
  {
    id: "gal-6",
    src: "/real-machine1.jpeg",
    alt: "Stainless steel semi-automatic capping and liquid filling bench machines",
    category: "Machinery",
    title: "SS Benchtop Filling & Capping Series",
  },
  {
    id: "gal-7",
    src: "/im-products/im-2855545201373-2.jpeg",
    alt: "Automatic Four Head Liquid Filling Machine",
    category: "Machinery",
    title: "Automatic Four-Head Liquid Filler",
  },
  {
    id: "gal-8",
    src: "/im-products/im-2855711243673-1.jpeg",
    alt: "Four Head Rotary ROPP Cap Sealing Machine",
    category: "Machinery",
    title: "4-Head Rotary ROPP Cap Sealing Machine",
  },
  {
    id: "gal-9",
    src: "/im-products/im-2855711243862-1.jpg",
    alt: "Continuous Induction Cap Sealing Machine",
    category: "Machinery",
    title: "Continuous Induction Cap Sealing Machine",
  },
  {
    id: "gal-10",
    src: "/im-products/im-2855586136288-1.jpeg",
    alt: "Rotary Glass Bottle Washing and Rinsing Machine",
    category: "Machinery",
    title: "Rotary Bottle Washing & Rinsing Machine",
  },
  {
    id: "gal-11",
    src: "/im-products/im-2855586156597-1.png",
    alt: "Automatic Bottle Sticker Labelling Machine",
    category: "Machinery",
    title: "Automatic Sticker Labelling Machine",
  },
  {
    id: "gal-12",
    src: "/real-capping-machine.jpeg",
    alt: "Precision 4-roller stainless steel ROPP capping head",
    category: "Spare Parts",
    title: "4-Roller ROPP Capping Head",
  },
  {
    id: "gal-13",
    src: "/real-star-plate.jpeg",
    alt: "Machined stainless steel bottle star wheel plate",
    category: "Spare Parts",
    title: "SS Bottle Star Wheel Plate",
  },
  {
    id: "gal-14",
    src: "/real-capping-assembly.jpeg",
    alt: "Complete capping spindle column and gear assembly",
    category: "Spare Parts",
    title: "Main Capping Spindle & Turret Column",
  },
  {
    id: "gal-15",
    src: "/real-giva-assembly.jpeg",
    alt: "Geneva mechanism indexing and star wheel drive assembly",
    category: "Spare Parts",
    title: "Geneva Indexing Drive Assembly",
  },
  {
    id: "gal-16",
    src: "/New2.jpeg",
    alt: "Open screw capping chuck jaws and drive housing",
    category: "Spare Parts",
    title: "Screw Capping Chuck & Drive Assembly",
  },
  {
    id: "gal-17",
    src: "/im-products/im-2855711244591-1.jpg",
    alt: "Magnetic torque capping head spare part",
    category: "Spare Parts",
    title: "Magnetic Torque Capping Head",
  },
  {
    id: "gal-18",
    src: "/im-products/im-2855645384397-1.jpeg",
    alt: "SS 316L volumetric piston filling syringe pump",
    category: "Spare Parts",
    title: "SS 316L Volumetric Filling Syringe",
  },
];

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryData.filter(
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
                      padding:
                        item.src.startsWith("/Factory") ? "0px" : "12px",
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
      {lightboxIndex !== null && (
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
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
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
