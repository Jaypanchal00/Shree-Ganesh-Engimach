"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FiCheckCircle,
  FiAlertTriangle,
  FiRefreshCw,
  FiActivity,
  FiGlobe,
  FiTool,
  FiMessageCircle,
  FiSearch,
  FiX,
} from "react-icons/fi";

interface SettingsPayload {
  dbConnected: boolean;
  integrations: {
    dbConfigured: boolean;
    cloudinaryConfigured: boolean;
    emailConfigured: boolean;
  };
  websiteSettings: {
    whatsappPhone: string;
    whatsappPhoneRaw: string;
    email: string;
    gstin: string;
    proprietor: string;
    address: string;
    hours: string;
    siteUrl: string;
  };
}

function SettingsInner() {
  const searchParams = useSearchParams();
  const qFromUrl = searchParams.get("q") || "";

  const [data, setData] = useState<SettingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(qFromUrl);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState("");
  const [seedError, setSeedError] = useState("");

  useEffect(() => {
    if (qFromUrl) setSearch(qFromUrl);
  }, [qFromUrl]);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      const json = await res.json();
      setData(json);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMsg("");
    setSeedError("");
    try {
      const res = await fetch("/api/admin/seed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force: true }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setSeedMsg(
          `Catalog synced cleanly (${json.productsSeeded} new products added, ${json.gallerySeeded} new gallery items added).`
        );
        await loadSettings();
      } else {
        setSeedError(json.error || "Catalog sync failed.");
      }
    } catch {
      setSeedError("Network error while syncing catalog.");
    } finally {
      setSeeding(false);
    }
  };

  const healthItems = [
    {
      label: "MongoDB Atlas Database",
      env: "MONGODB_URI",
      ok: Boolean(data?.dbConnected),
      detail: data?.dbConnected
        ? "Connected and serving live inquiries, catalog & analytics."
        : "Configure MONGODB_URI in .env.local or Vercel Environment Variables.",
    },
    {
      label: "Image & Photo Uploads",
      env: data?.integrations?.cloudinaryConfigured
        ? "CLOUDINARY CDN"
        : "MONGODB MEDIA STORAGE",
      ok: Boolean(data?.integrations?.cloudinaryConfigured || data?.dbConnected),
      detail: data?.integrations?.cloudinaryConfigured
        ? "Cloudinary CDN Active — ready for machine and gallery photo uploads."
        : data?.dbConnected
          ? "Direct MongoDB Media Storage Active — Admin uploads work without Cloudinary."
          : "Connect MONGODB_URI to enable live photo uploads from Admin.",
    },
    {
      label: "Gmail Inquiry Notifications",
      env: "EMAIL_USER / EMAIL_PASS",
      ok: Boolean(data?.integrations?.emailConfigured),
      detail: data?.integrations?.emailConfigured
        ? "Sending lead alerts cleanly via Gmail SMTP."
        : "Add EMAIL_USER & Gmail App Password EMAIL_PASS.",
    },
  ];

  const q = search.trim().toLowerCase();

  const visibleHealth = healthItems.filter(
    (item) =>
      !q ||
      item.label.toLowerCase().includes(q) ||
      item.env.toLowerCase().includes(q) ||
      item.detail.toLowerCase().includes(q) ||
      "system health".includes(q)
  );

  const settingCards = data?.websiteSettings
    ? [
        {
          key: "whatsapp",
          title: "WhatsApp Direct Number",
          value: data.websiteSettings.whatsappPhone,
          detail: "Used across floating WhatsApp button, Quick Enquiry, product pages & CRM quick replies.",
          highlight: true,
        },
        {
          key: "email",
          title: "Inquiry Email & Live Domain",
          value: data.websiteSettings.email,
          detail: `Site URL: ${data.websiteSettings.siteUrl}`,
          highlight: false,
        },
        {
          key: "profile",
          title: "Registered Business Profile",
          value: `GSTIN: ${data.websiteSettings.gstin} · ${data.websiteSettings.proprietor}`,
          detail: data.websiteSettings.address,
          highlight: false,
        },
      ]
    : [];

  const visibleSettings = settingCards.filter(
    (card) =>
      !q ||
      card.title.toLowerCase().includes(q) ||
      card.value.toLowerCase().includes(q) ||
      card.detail.toLowerCase().includes(q) ||
      "website settings".includes(q)
  );

  const showTools =
    !q ||
    "maintenance tools sync default catalog to mongodb database".includes(q) ||
    "catalog".includes(q) ||
    "sync".includes(q);

  const noMatch =
    !loading && visibleHealth.length === 0 && visibleSettings.length === 0 && !showTools;

  return (
    <div style={{ display: "grid", gap: "22px" }}>
      <div>
        <p className="eyebrow" style={{ marginBottom: "4px" }}>
          Configuration &amp; Maintenance
        </p>
        <h1 style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.9rem)", margin: 0, color: "#0e223d" }}>
          System Health, Website Settings &amp; Tools
        </h1>
      </div>

      {/* Settings Search Bar */}
      <div className="sge-search-bar-card" style={{ marginBottom: 0 }}>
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
            placeholder="Search settings (MongoDB, Uploads, Gmail, WhatsApp, GSTIN, Sync)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear settings search"
              className="sge-search-clear-btn"
              onClick={() => setSearch("")}
            >
              <FiX size={13} />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="sge-admin-card" style={{ padding: "36px", textAlign: "center", color: "#64748b" }}>
          Loading system settings...
        </div>
      ) : noMatch ? (
        <div className="sge-admin-card" style={{ padding: "36px", textAlign: "center", color: "#64748b" }}>
          No settings matched &ldquo;{search.trim()}&rdquo;.
          <div style={{ marginTop: "12px" }}>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setSearch("")}>
              Reset Search
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 1. System Health */}
          {visibleHealth.length > 0 && (
            <section className="sge-admin-card" style={{ padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <FiActivity size={18} style={{ color: "#c81e2b" }} />
                <h2 style={{ fontSize: "1.12rem", margin: 0, color: "#0e223d" }}>
                  System Health
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "14px" }}>
                {visibleHealth.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderRadius: "12px",
                      padding: "16px",
                      background: "#f8fafc",
                      border: `1px solid ${item.ok ? "#bbf7d0" : "#fde68a"}`,
                      display: "grid",
                      gap: "6px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <strong style={{ fontSize: "0.94rem", color: "#0e223d" }}>{item.label}</strong>
                      {item.ok ? (
                        <FiCheckCircle size={18} style={{ color: "#15803d", flexShrink: 0 }} />
                      ) : (
                        <FiAlertTriangle size={18} style={{ color: "#d97706", flexShrink: 0 }} />
                      )}
                    </div>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: item.ok ? "#15803d" : "#b45309" }}>
                      {item.ok ? "Connected & Active" : `Pending (${item.env})`}
                    </span>
                    <p style={{ margin: 0, fontSize: "0.82rem", color: "#475569", lineHeight: 1.5 }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 2. Website Settings */}
          {visibleSettings.length > 0 && (
            <section className="sge-admin-card" style={{ padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <FiGlobe size={18} style={{ color: "#0e223d" }} />
                <h2 style={{ fontSize: "1.12rem", margin: 0, color: "#0e223d" }}>
                  Website Settings &amp; WhatsApp Configuration
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px" }}>
                {visibleSettings.map((card) => (
                  <div
                    key={card.key}
                    style={{
                      padding: "14px 16px",
                      borderRadius: "10px",
                      background: card.highlight ? "#f0fdf4" : "#f8fafc",
                      border: `1px solid ${card.highlight ? "#bbf7d0" : "#e2e8f0"}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: card.highlight ? "#15803d" : "#64748b",
                        textTransform: "uppercase",
                      }}
                    >
                      {card.highlight && <FiMessageCircle size={14} />} {card.title}
                    </div>
                    <strong style={{ display: "block", fontSize: "0.98rem", color: "#0e223d", margin: "6px 0 4px" }}>
                      {card.value}
                    </strong>
                    <span style={{ fontSize: "0.82rem", color: "#475569" }}>
                      {card.detail}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3. Maintenance Tools */}
          {showTools && (
            <section className="sge-admin-card" style={{ padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <FiTool size={18} style={{ color: "#c81e2b" }} />
                <h2 style={{ fontSize: "1.12rem", margin: 0, color: "#0e223d" }}>
                  Maintenance Tools
                </h2>
              </div>
              <p style={{ margin: "0 0 16px", fontSize: "0.9rem", color: "#475569", maxWidth: "660px" }}>
                Synchronize the default catalog from code into MongoDB without overwriting or duplicating any machines or gallery items you already edited.
              </p>

              <button
                type="button"
                onClick={handleSeed}
                disabled={seeding || !data?.dbConnected}
                className="btn btn--navy btn--sm"
                style={{ minHeight: "42px", padding: "0 18px" }}
              >
                <FiRefreshCw size={15} />
                {seeding ? "Syncing Catalog..." : "Sync Default Catalog to MongoDB"}
              </button>

              {seedMsg && (
                <div style={{ marginTop: "14px", padding: "12px 14px", borderRadius: "10px", background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", fontSize: "0.88rem", fontWeight: 600 }}>
                  {seedMsg}
                </div>
              )}
              {seedError && (
                <div style={{ marginTop: "14px", padding: "12px 14px", borderRadius: "10px", background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", fontSize: "0.88rem", fontWeight: 600 }}>
                  {seedError}
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default function SettingsClient() {
  return (
    <Suspense fallback={<div className="sge-admin-card" style={{ padding: "36px", textAlign: "center" }}>Loading Settings...</div>}>
      <SettingsInner />
    </Suspense>
  );
}
