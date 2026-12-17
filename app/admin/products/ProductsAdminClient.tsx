"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiUpload,
  FiX,
  FiSearch,
  FiExternalLink,
} from "react-icons/fi";
import { compressImageFile } from "@/lib/client-image";

interface AdminProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  images?: string[];
  description: string;
  longDescription?: string;
  price?: string;
  badge?: string;
  specs: Record<string, string>;
  industries: string[];
  features?: string[];
  isActive?: boolean;
}

const CATEGORY_OPTIONS = [
  { value: "filling", label: "Filling Machines" },
  { value: "capping", label: "Capping Machines" },
  { value: "sealing", label: "Sealing Machines" },
  { value: "washing", label: "Washing Machines" },
  { value: "labeling", label: "Labeling Machines" },
  { value: "material-handling", label: "Conveyors & Inspection" },
  { value: "spare-parts", label: "Spare Parts" },
];

function ProductsAdminInner() {
  const searchParams = useSearchParams();
  const qFromUrl = searchParams.get("q") || "";
  const isNewFromUrl = searchParams.get("new") === "1";

  const [items, setItems] = useState<AdminProduct[]>([]);
  const [dbConnected, setDbConnected] = useState(true);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(qFromUrl);
  const [catFilter, setCatFilter] = useState("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("filling");
  const [price, setPrice] = useState("");
  const [badge, setBadge] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [industriesText, setIndustriesText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [specsList, setSpecsList] = useState<{ k: string; v: string }[]>([
    { k: "Capacity", v: "" },
    { k: "Body Material", v: "SS 304 / SS 316" },
  ]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const openNewDrawer = useCallback(() => {
    setEditingId(null);
    setName("");
    setCategory("filling");
    setPrice("");
    setBadge("New Model");
    setImage("");
    setDescription("");
    setLongDescription("");
    setIndustriesText("Pharmaceuticals, Beverages, Edible Oil");
    setFeaturesText("SS 304 / 316L contact parts\nEasy bottle size changeover");
    setSpecsList([
      { k: "Capacity", v: "" },
      { k: "Body Material", v: "SS 304 / SS 316L" },
    ]);
    setErrMsg("");
    setDrawerOpen(true);
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      const json = await res.json();
      setDbConnected(Boolean(json.dbConnected));
      setItems(json.products || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (qFromUrl) setSearch(qFromUrl);
  }, [qFromUrl]);

  useEffect(() => {
    if (isNewFromUrl) openNewDrawer();
  }, [isNewFromUrl, openNewDrawer]);

  const openEditDrawer = (p: AdminProduct) => {
    setEditingId(p.id);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price || "");
    setBadge(p.badge || "");
    setImage(p.image);
    setDescription(p.description);
    setLongDescription(p.longDescription || p.description);
    setIndustriesText((p.industries || []).join(", "));
    setFeaturesText((p.features || []).join("\n"));
    const entries = Object.entries(p.specs || {});
    setSpecsList(
      entries.length > 0
        ? entries.map(([k, v]) => ({ k, v: String(v) }))
        : [{ k: "Capacity", v: "" }]
    );
    setErrMsg("");
    setDrawerOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrMsg("");
    try {
      const processed = await compressImageFile(file);
      const fd = new FormData();
      fd.append("file", processed);
      fd.append("folder", "sge-products");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.url) {
        setImage(json.url);
      } else {
        setErrMsg(json.error || "Image upload failed.");
      }
    } catch {
      setErrMsg("Upload error.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dbConnected) {
      setErrMsg("Connect MONGODB_URI first before saving product changes.");
      return;
    }
    setSaving(true);
    setErrMsg("");

    const specsObj: Record<string, string> = {};
    for (const pair of specsList) {
      if (pair.k.trim() && pair.v.trim()) {
        specsObj[pair.k.trim()] = pair.v.trim();
      }
    }

    const payload = {
      name: name.trim(),
      category,
      price: price.trim(),
      badge: badge.trim(),
      image: image.trim(),
      images: [image.trim()],
      description: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      specs: specsObj,
      industries: industriesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      features: featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const res = editingId
        ? await fetch(`/api/admin/products/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/admin/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const json = await res.json();
      if (res.ok && json.success) {
        setDrawerOpen(false);
        await loadProducts();
      } else {
        setErrMsg(json.error || "Could not save product.");
      }
    } catch {
      setErrMsg("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!dbConnected) {
      alert("Connect MONGODB_URI first to delete database products.");
      return;
    }
    if (!window.confirm(`Delete "${title}"?`)) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    await loadProducts();
  };

  const filtered = items.filter((p) => {
    const matchCat = catFilter === "all" || p.category === catFilter;
    const q = search.trim().toLowerCase();
    if (!q) return matchCat;
    const matchQ =
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.badge || "").toLowerCase().includes(q) ||
      (p.industries || []).some((ind) => ind.toLowerCase().includes(q));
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
            Dynamic Catalog Manager
          </p>
          <h1 style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.9rem)", margin: 0, color: "#0e223d" }}>
            Machines &amp; CNC Spares ({filtered.length})
          </h1>
        </div>

        <button
          type="button"
          onClick={openNewDrawer}
          className="btn btn--primary"
          style={{ minHeight: "42px", padding: "0 18px" }}
        >
          <FiPlus size={16} /> Add New Machine / Spare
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
          Showing default catalog from code. Add <code>MONGODB_URI</code> to edit, add, or delete products and upload photos live.
        </div>
      )}

      {/* Search & Category Bar */}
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
            placeholder="Search machine name, category, badge, or industry..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear machine search"
              className="sge-search-clear-btn"
              onClick={() => setSearch("")}
            >
              <FiX size={13} />
            </button>
          )}
        </div>
        <select
          aria-label="Filter category"
          className="form-input"
          style={{ width: "auto", minWidth: "200px" }}
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          Loading products...
        </div>
      ) : filtered.length === 0 ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          No machines or spare parts match your search.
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
            gap: "16px",
          }}
        >
          {filtered.map((item) => (
            <div
              key={item.id}
              className="sge-admin-card"
              style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "72px",
                    height: "72px",
                    objectFit: "contain",
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    background: "#ffffff",
                    flexShrink: 0,
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#c81e2b", textTransform: "uppercase" }}>
                    {item.category}
                  </span>
                  <h3 style={{ fontSize: "0.96rem", margin: "2px 0", color: "#0e223d" }}>
                    {item.name}
                  </h3>
                  {item.price && (
                    <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "#15803d" }}>
                      {item.price}
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
                <button
                  type="button"
                  onClick={() => openEditDrawer(item)}
                  className="btn btn--ghost btn--sm"
                  style={{ flex: 1, minHeight: "36px" }}
                >
                  <FiEdit2 size={14} /> Edit
                </button>
                <Link
                  href={`/products/${item.id}`}
                  target="_blank"
                  className="btn btn--ghost btn--sm"
                  style={{ minHeight: "36px", padding: "0 12px" }}
                  aria-label={`View ${item.name}`}
                >
                  <FiExternalLink size={14} />
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.name)}
                  aria-label={`Delete ${item.name}`}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    border: "1px solid #fecaca",
                    background: "#fef2f2",
                    color: "#b91c1c",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Right Side Canvas Drawer for Add / Edit Machine */}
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
                  Catalog Side Canvas
                </span>
                <h2 style={{ fontSize: "1.18rem", margin: "2px 0 0", color: "#0e223d" }}>
                  {editingId ? "Edit Machine / Spare Part" : "Add New Machine / Spare Part"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close drawer"
                className="sge-icon-btn"
              >
                <FiX size={17} />
              </button>
            </div>

            <div className="sge-right-drawer__body">
              <form onSubmit={handleSave} style={{ display: "grid", gap: "14px" }}>
                <div>
                  <label className="form-label">Machine / Spare Name *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div>
                    <label className="form-label">Category *</label>
                    <select
                      className="form-input"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Approx. Price (e.g. ₹ 1,50,000)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div>
                    <label className="form-label">Badge Label (e.g. Best Seller)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="form-label">Industries (comma separated)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={industriesText}
                      onChange={(e) => setIndustriesText(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Image URL * (or Upload Photo)</label>
                  {image && (
                    <div
                      style={{
                        marginBottom: "8px",
                        padding: "8px",
                        borderRadius: "10px",
                        border: "1px solid #e2e8f0",
                        background: "#f8fafc",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image}
                        alt="Machine preview"
                        style={{
                          width: "56px",
                          height: "56px",
                          objectFit: "contain",
                          borderRadius: "8px",
                          background: "#ffffff",
                        }}
                      />
                      <span style={{ fontSize: "0.78rem", color: "#475569", wordBreak: "break-all" }}>
                        Preview ready
                      </span>
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <input
                      type="text"
                      required
                      className="form-input"
                      style={{ flex: 1 }}
                      placeholder="/im-products/... or uploaded photo URL"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                    />
                    <label
                      className="btn btn--navy btn--sm"
                      style={{ cursor: "pointer", minHeight: "46px" }}
                    >
                      <FiUpload size={14} />
                      {uploading ? "Uploading..." : "Upload Image"}
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="form-label">Short Description *</label>
                  <textarea
                    required
                    rows={2}
                    className="form-input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label">Long Description (optional)</label>
                  <textarea
                    rows={2}
                    className="form-input"
                    value={longDescription}
                    onChange={(e) => setLongDescription(e.target.value)}
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>
                      Technical Specifications
                    </label>
                    <button
                      type="button"
                      onClick={() => setSpecsList((prev) => [...prev, { k: "", v: "" }])}
                      style={{ fontSize: "0.78rem", fontWeight: 700, color: "#c81e2b", background: "none", border: "none", cursor: "pointer" }}
                    >
                      + Add Spec Row
                    </button>
                  </div>
                  <div style={{ display: "grid", gap: "8px" }}>
                    {specsList.map((pair, idx) => (
                      <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "8px" }}>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Spec Name (e.g. Speed)"
                          value={pair.k}
                          onChange={(e) =>
                            setSpecsList((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, k: e.target.value } : item
                              )
                            )
                          }
                        />
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Value (e.g. 60 BPM)"
                          value={pair.v}
                          onChange={(e) =>
                            setSpecsList((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, v: e.target.value } : item
                              )
                            )
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSpecsList((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label="Remove spec row"
                          style={{
                            width: "40px",
                            borderRadius: "8px",
                            border: "1px solid #fecaca",
                            background: "#fef2f2",
                            color: "#b91c1c",
                            cursor: "pointer",
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="form-label">Key Highlights (one per line)</label>
                  <textarea
                    rows={3}
                    className="form-input"
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                  />
                </div>

                {errMsg && (
                  <div style={{ padding: "10px 12px", borderRadius: "8px", background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", fontSize: "0.84rem", fontWeight: 600 }}>
                    {errMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn--primary"
                  style={{ width: "100%", marginTop: "6px" }}
                >
                  {saving ? "Saving..." : editingId ? "Update Machine" : "Create Machine"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsAdminClient() {
  return (
    <Suspense fallback={<div className="sge-admin-card" style={{ padding: "40px", textAlign: "center" }}>Loading Catalog...</div>}>
      <ProductsAdminInner />
    </Suspense>
  );
}
