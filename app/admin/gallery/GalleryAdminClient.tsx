"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FiPlus, FiTrash2, FiUpload, FiSearch, FiX } from "react-icons/fi";
import type { GalleryItemRecord } from "@/lib/gallery-defaults";
import { compressImageFile } from "@/lib/client-image";

const GALLERY_CATS = ["Factory & Works", "Machinery", "Spare Parts"];

function GalleryAdminInner() {
  const searchParams = useSearchParams();
  const qFromUrl = searchParams.get("q") || "";
  const isNewFromUrl = searchParams.get("new") === "1";

  const [items, setItems] = useState<GalleryItemRecord[]>([]);
  const [dbConnected, setDbConnected] = useState(true);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(qFromUrl);
  const [catFilter, setCatFilter] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(GALLERY_CATS[1]);
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const loadGallery = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/gallery");
      const json = await res.json();
      setDbConnected(Boolean(json.dbConnected));
      setItems(json.items || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  useEffect(() => {
    if (qFromUrl) setSearch(qFromUrl);
  }, [qFromUrl]);

  useEffect(() => {
    if (isNewFromUrl) setDrawerOpen(true);
  }, [isNewFromUrl]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrMsg("");
    try {
      const processed = await compressImageFile(file);
      const fd = new FormData();
      fd.append("file", processed);
      fd.append("folder", "sge-gallery");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.url) {
        setSrc(json.url);
      } else {
        setErrMsg(json.error || "Upload failed.");
      }
    } catch {
      setErrMsg("Upload network error.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dbConnected) {
      setErrMsg("Connect MONGODB_URI first to add gallery photos.");
      return;
    }
    setSaving(true);
    setErrMsg("");
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          category,
          src: src.trim(),
          alt: alt.trim() || title.trim(),
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setTitle("");
        setSrc("");
        setAlt("");
        setDrawerOpen(false);
        await loadGallery();
      } else {
        setErrMsg(json.error || "Could not add photo.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, label: string) => {
    if (!dbConnected) {
      alert("Connect MONGODB_URI first to delete gallery photos.");
      return;
    }
    if (!window.confirm(`Remove "${label}" from gallery?`)) return;
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    await loadGallery();
  };

  const filteredItems = items.filter((item) => {
    const matchCat = catFilter === "all" || item.category === catFilter;
    const q = search.trim().toLowerCase();
    if (!q) return matchCat;
    const matchQ =
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.alt || "").toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "14px",
          marginBottom: "20px",
        }}
      >
        <div>
          <p className="eyebrow" style={{ marginBottom: "4px" }}>
            Workshop &amp; Machinery Visuals
          </p>
          <h1 style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.9rem)", margin: 0, color: "#0e223d" }}>
            Gallery Manager ({filteredItems.length})
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="btn btn--primary"
          style={{ minHeight: "42px", padding: "0 18px" }}
        >
          <FiPlus size={16} /> Add Gallery Photo
        </button>
      </div>

      {!dbConnected && (
        <div
          style={{
            marginBottom: "18px",
            padding: "14px 16px",
            borderRadius: "12px",
            background: "#fffbeb",
            border: "1px solid #fde68a",
            color: "#92400e",
            fontSize: "0.88rem",
            fontWeight: 600,
          }}
        >
          Showing default gallery items from code. Connect <code>MONGODB_URI</code> to upload and manage photos live.
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="sge-search-bar-card">
        <div className="sge-search-input-box">
          <FiSearch
            size={16}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#64748b",
            }}
          />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: "36px", paddingRight: search ? "36px" : "12px" }}
            placeholder="Search gallery photos by title, category or alt text..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear gallery search"
              className="sge-search-clear-btn"
              onClick={() => setSearch("")}
            >
              <FiX size={13} />
            </button>
          )}
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setCatFilter("all")}
            className={`chip ${catFilter === "all" ? "is-active" : ""}`}
          >
            All Photos
          </button>
          {GALLERY_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`chip ${catFilter === cat ? "is-active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          Loading gallery...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          No gallery photos match your search.
          <div style={{ marginTop: "12px" }}>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => {
                setSearch("");
                setCatFilter("all");
              }}
            >
              Reset Search &amp; Filters
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(245px, 1fr))", gap: "16px" }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="sge-admin-card"
              style={{
                padding: 0,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ aspectRatio: "4 / 3", background: "#f8fafc", display: "grid", placeItems: "center", padding: "8px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <div style={{ padding: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                <div style={{ minWidth: 0 }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#c81e2b", textTransform: "uppercase" }}>
                    {item.category}
                  </span>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#0e223d" }}>
                    {item.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.title)}
                  aria-label={`Delete ${item.title}`}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    border: "1px solid #fecaca",
                    background: "#fef2f2",
                    color: "#b91c1c",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Right Side Canvas Drawer for Uploading Gallery Photo */}
      {drawerOpen && (
        <div
          className="sge-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="sge-right-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="sge-right-drawer__head">
              <div>
                <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#c81e2b", textTransform: "uppercase" }}>
                  Gallery Side Canvas
                </span>
                <h2 style={{ fontSize: "1.18rem", margin: "2px 0 0", color: "#0e223d" }}>
                  Add New Gallery Photo
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close gallery drawer"
                className="sge-icon-btn"
              >
                <FiX size={17} />
              </button>
            </div>

            <div className="sge-right-drawer__body">
              <form onSubmit={handleAdd} style={{ display: "grid", gap: "14px" }}>
                <div>
                  <label className="form-label">Photo Title *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. 6-Head ROPP Capper Trial at Odhav"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label">Category *</label>
                  <select
                    className="form-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {GALLERY_CATS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">SEO Alt Text (optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Describes the photo for Google"
                    value={alt}
                    onChange={(e) => setAlt(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label">Image URL * (or Upload Photo)</label>
                  {src && (
                    <div
                      style={{
                        marginBottom: "10px",
                        padding: "10px",
                        borderRadius: "10px",
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        textAlign: "center",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt="Uploaded preview"
                        style={{ maxHeight: "150px", maxWidth: "100%", objectFit: "contain" }}
                      />
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                    <input
                      type="text"
                      required
                      className="form-input"
                      style={{ flex: "1 1 220px" }}
                      placeholder="Image URL * (use Upload Photo button or paste URL)"
                      value={src}
                      onChange={(e) => setSrc(e.target.value)}
                    />
                    <label className="btn btn--navy btn--sm" style={{ cursor: "pointer", minHeight: "46px" }}>
                      <FiUpload size={14} />
                      {uploading ? "Uploading..." : "Upload Photo"}
                      <input type="file" accept="image/*" hidden onChange={handleUpload} />
                    </label>
                  </div>
                </div>

                {errMsg && (
                  <div style={{ padding: "10px 12px", borderRadius: "8px", background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", fontSize: "0.84rem", fontWeight: 600 }}>
                    {errMsg}
                  </div>
                )}

                <button type="submit" disabled={saving} className="btn btn--primary" style={{ minHeight: "46px", width: "100%" }}>
                  <FiPlus size={15} /> {saving ? "Adding..." : "Add to Gallery"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GalleryAdminClient() {
  return (
    <Suspense fallback={<div className="sge-admin-card" style={{ padding: "40px", textAlign: "center" }}>Loading Gallery...</div>}>
      <GalleryAdminInner />
    </Suspense>
  );
}
