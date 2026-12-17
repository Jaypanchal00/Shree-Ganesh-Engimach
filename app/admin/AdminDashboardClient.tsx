"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  FiInbox,
  FiBell,
  FiClock,
  FiCheckCircle,
  FiPackage,
  FiEye,
  FiArrowRight,
  FiMessageCircle,
  FiPhone,
  FiFileText,
  FiPlus,
  FiImage,
  FiX,
  FiSearch,
  FiSave,
} from "react-icons/fi";

interface InquiryItem {
  _id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  product: string;
  message: string;
  source: string;
  status: string;
  notes: string;
  createdAt: string;
}

interface OverviewData {
  dbConnected: boolean;
  kpis: {
    totalInquiries: number;
    newInquiries: number;
    pendingFollowUps: number;
    convertedLeads: number;
    activeProducts: number;
    galleryCount: number;
    totalViews: number;
  };
  topViewedProducts: { id: string; name: string; image: string; views: number }[];
  recentInquiries: InquiryItem[];
}

const LEAD_STATUSES = ["New", "Called", "Quoted", "Won", "Closed"];

function formatWaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function getStatusStyle(status: string): { bg: string; color: string } {
  switch (status) {
    case "New":
      return { bg: "#fee2e2", color: "#b91c1c" };
    case "Called":
      return { bg: "#fef3c7", color: "#92400e" };
    case "Quoted":
      return { bg: "#dbeafe", color: "#1d4ed8" };
    case "Won":
      return { bg: "#dcfce7", color: "#15803d" };
    default:
      return { bg: "#e2e8f0", color: "#334155" };
  }
}

export default function AdminDashboardClient({
  adminEmail,
}: {
  adminEmail: string;
}) {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "New" | "followup">("all");
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);
  const [drawerNotes, setDrawerNotes] = useState("");
  const [savingDrawer, setSavingDrawer] = useState(false);

  const loadOverview = useCallback(async () => {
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
    loadOverview();
  }, [loadOverview]);

  const openInquiryDrawer = (inq: InquiryItem) => {
    setSelectedInquiry(inq);
    setDrawerNotes(inq.notes || "");
  };

  const updateDrawerInquiry = async (payload: { status?: string; notes?: string }) => {
    if (!selectedInquiry) return;
    setSavingDrawer(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${selectedInquiry._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = {
          ...selectedInquiry,
          status: payload.status ?? selectedInquiry.status,
          notes: payload.notes ?? selectedInquiry.notes,
        };
        setSelectedInquiry(updated);
        await loadOverview();
      }
    } finally {
      setSavingDrawer(false);
    }
  };

  const filteredInquiries = useMemo(() => {
    const list = data?.recentInquiries || [];
    const q = search.trim().toLowerCase();
    return list.filter((inq) => {
      const matchStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "New"
            ? inq.status === "New"
            : inq.status === "Called" || inq.status === "Quoted";
      if (!matchStatus) return false;
      if (!q) return true;
      return (
        inq.name.toLowerCase().includes(q) ||
        inq.phone.toLowerCase().includes(q) ||
        inq.product.toLowerCase().includes(q) ||
        inq.company.toLowerCase().includes(q) ||
        inq.status.toLowerCase().includes(q)
      );
    });
  }, [data?.recentInquiries, search, statusFilter]);

  const filteredTopProducts = useMemo(() => {
    const list = data?.topViewedProducts || [];
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) => p.name.toLowerCase().includes(q));
  }, [data?.topViewedProducts, search]);

  const kpiCards = [
    {
      label: "Total Inquiries",
      value: data?.kpis?.totalInquiries ?? 0,
      sub: "All received website leads",
      icon: FiInbox,
      color: "#0e223d",
      href: "/admin/inquiries",
    },
    {
      label: "New Inquiries",
      value: data?.kpis?.newInquiries ?? 0,
      sub: "Awaiting first response",
      icon: FiBell,
      color: "#c81e2b",
      href: "/admin/inquiries?status=New",
    },
    {
      label: "Pending Follow-ups",
      value: data?.kpis?.pendingFollowUps ?? 0,
      sub: "Called or quotation sent",
      icon: FiClock,
      color: "#d97706",
      href: "/admin/inquiries?status=Called",
    },
    {
      label: "Converted Leads",
      value: data?.kpis?.convertedLeads ?? 0,
      sub: "Marked as Won in CRM",
      icon: FiCheckCircle,
      color: "#15803d",
      href: "/admin/inquiries?status=Won",
    },
    {
      label: "Active Machines & Spares",
      value: data?.kpis?.activeProducts ?? 0,
      sub: `${data?.kpis?.galleryCount ?? 0} gallery photos live`,
      icon: FiPackage,
      color: "#0e223d",
      href: "/admin/products",
    },
    {
      label: "Machine Page Views",
      value: data?.kpis?.totalViews ?? 0,
      sub: "Tracked across product pages",
      icon: FiEye,
      color: "#1d4ed8",
      href: "/admin/products",
    },
  ];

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
            Signed in as {adminEmail}
          </p>
          <h1 style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.95rem)", margin: 0, color: "#0e223d" }}>
            Business &amp; Website Overview
          </h1>
        </div>

        <Link
          href="/admin/inquiries"
          className="btn btn--primary"
          style={{ minHeight: "42px", padding: "0 18px" }}
        >
          Open Leads CRM <FiArrowRight size={15} />
        </Link>
      </div>

      {/* Dashboard Search & Quick Filter Bar */}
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
            style={{ paddingLeft: "38px", paddingRight: search ? "36px" : "12px" }}
            placeholder="Search recent leads, phone numbers, or viewed machines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear dashboard search"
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
            onClick={() => setStatusFilter("all")}
            className={`chip ${statusFilter === "all" ? "is-active" : ""}`}
          >
            All Recent
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("New")}
            className={`chip ${statusFilter === "New" ? "is-active" : ""}`}
          >
            New Only
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("followup")}
            className={`chip ${statusFilter === "followup" ? "is-active" : ""}`}
          >
            Follow-ups
          </button>
        </div>
      </div>

      {loading ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          Loading live MongoDB metrics...
        </div>
      ) : (
        <>
          {/* KPI Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))",
              gap: "14px",
              marginBottom: "24px",
            }}
          >
            {kpiCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="sge-admin-card"
                  style={{
                    padding: "18px 20px",
                    textDecoration: "none",
                    display: "block",
                    transition: "transform 0.16s ease, border-color 0.16s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "10px",
                    }}
                  >
                    <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>
                      {card.label}
                    </span>
                    <Icon size={18} style={{ color: card.color }} />
                  </div>
                  <div
                    style={{
                      fontSize: "1.9rem",
                      fontWeight: 800,
                      color: "#0e223d",
                      lineHeight: 1.1,
                      marginBottom: "6px",
                    }}
                  >
                    {card.value}
                  </div>
                  <div style={{ fontSize: "0.76rem", color: "#64748b" }}>{card.sub}</div>
                </Link>
              );
            })}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))",
              gap: "20px",
              alignItems: "start",
            }}
          >
            {/* Recent Customer Inquiries */}
            <div className="sge-admin-card" style={{ padding: "22px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                }}
              >
                <h2 style={{ fontSize: "1.08rem", margin: 0, color: "#0e223d" }}>
                  Recent Customer Inquiries ({filteredInquiries.length})
                </h2>
                <Link
                  href="/admin/inquiries"
                  style={{ fontSize: "0.82rem", fontWeight: 700, color: "#c81e2b" }}
                >
                  View all →
                </Link>
              </div>

              {!filteredInquiries.length ? (
                <p style={{ fontSize: "0.9rem", color: "#64748b", margin: 0 }}>
                  {search || statusFilter !== "all"
                    ? "No recent inquiries match your filter."
                    : data?.dbConnected
                      ? "No inquiries saved yet. Quick Enquiry & Contact submissions will appear here."
                      : "Database is disconnected. Check Settings → System Health to connect MongoDB Atlas."}
                </p>
              ) : (
                <div style={{ display: "grid", gap: "12px" }}>
                  {filteredInquiries.map((inq) => {
                    const waPhone = formatWaPhone(inq.phone);
                    const badgeStyle = getStatusStyle(inq.status);
                    const waMsg = `Hello ${inq.name}, thank you for contacting Shree Ganesh Engimach regarding ${inq.product}.`;

                    return (
                      <div
                        key={inq._id}
                        style={{
                          padding: "14px",
                          borderRadius: "12px",
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          display: "grid",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: "10px",
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <strong style={{ display: "block", fontSize: "0.95rem", color: "#0e223d" }}>
                              {inq.name}
                            </strong>
                            <span style={{ display: "block", fontSize: "0.82rem", color: "#334155", marginTop: "2px" }}>
                              {inq.phone} ·{" "}
                              {new Date(inq.createdAt).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                            <span
                              style={{
                                display: "block",
                                fontSize: "0.82rem",
                                fontWeight: 700,
                                color: "#c81e2b",
                                marginTop: "4px",
                              }}
                            >
                              {inq.product}
                            </span>
                          </div>

                          <span
                            style={{
                              flexShrink: 0,
                              padding: "4px 10px",
                              borderRadius: "999px",
                              fontSize: "0.74rem",
                              fontWeight: 700,
                              background: badgeStyle.bg,
                              color: badgeStyle.color,
                            }}
                          >
                            {inq.status}
                          </span>
                        </div>

                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          {waPhone && (
                            <a
                              href={`https://wa.me/${waPhone}?text=${encodeURIComponent(waMsg)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn--wa btn--sm"
                              style={{ minHeight: "34px", padding: "0 12px", fontSize: "0.8rem" }}
                            >
                              <FiMessageCircle size={13} /> WhatsApp
                            </a>
                          )}
                          <a
                            href={`tel:${inq.phone}`}
                            className="btn btn--ghost btn--sm"
                            style={{ minHeight: "34px", padding: "0 12px", fontSize: "0.8rem" }}
                          >
                            <FiPhone size={13} /> Call
                          </a>
                          <button
                            type="button"
                            onClick={() => openInquiryDrawer(inq)}
                            className="btn btn--navy btn--sm"
                            style={{ minHeight: "34px", padding: "0 12px", fontSize: "0.8rem" }}
                          >
                            <FiFileText size={13} /> View Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Most Viewed Machines + Quick Actions */}
            <div style={{ display: "grid", gap: "20px", alignContent: "start" }}>
              {/* Most Viewed Machines */}
              <div className="sge-admin-card" style={{ padding: "22px" }}>
                <h2 style={{ fontSize: "1.08rem", margin: "0 0 14px", color: "#0e223d" }}>
                  Most Viewed Machines
                </h2>
                {!filteredTopProducts.length ? (
                  <p style={{ fontSize: "0.88rem", color: "#64748b", margin: 0 }}>
                    {search
                      ? "No viewed machines matched your search."
                      : "Product page views will appear here as visitors inspect machinery pages."}
                  </p>
                ) : (
                  <div style={{ display: "grid", gap: "10px" }}>
                    {filteredTopProducts.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.id}`}
                        target="_blank"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "8px 10px",
                          borderRadius: "10px",
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={p.name}
                          style={{
                            width: "46px",
                            height: "46px",
                            objectFit: "contain",
                            borderRadius: "8px",
                            background: "#ffffff",
                            border: "1px solid #dde3ec",
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            flex: 1,
                            fontSize: "0.88rem",
                            fontWeight: 700,
                            color: "#0e223d",
                            minWidth: 0,
                          }}
                        >
                          {p.name}
                        </span>
                        <strong
                          style={{
                            flexShrink: 0,
                            fontSize: "0.84rem",
                            color: "#c81e2b",
                            background: "#fef2f2",
                            padding: "4px 9px",
                            borderRadius: "999px",
                          }}
                        >
                          {p.views} {p.views === 1 ? "view" : "views"}
                        </strong>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div
                style={{
                  background: "linear-gradient(155deg, #081528 0%, #0e223d 100%)",
                  color: "#ffffff",
                  borderRadius: "14px",
                  padding: "22px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                <h3 style={{ fontSize: "1.02rem", margin: "0 0 14px", color: "#ffffff" }}>
                  Quick Actions
                </h3>
                <div style={{ display: "grid", gap: "10px" }}>
                  <Link href="/admin/products?new=1" className="btn btn--primary btn--sm" style={{ justifyContent: "flex-start" }}>
                    <FiPlus size={15} /> Add Machine
                  </Link>
                  <Link
                    href="/admin/gallery?new=1"
                    className="btn btn--sm"
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      color: "#ffffff",
                      justifyContent: "flex-start",
                    }}
                  >
                    <FiImage size={15} /> Upload Gallery Photo
                  </Link>
                  <Link
                    href="/admin/inquiries?status=New"
                    className="btn btn--sm"
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      color: "#ffffff",
                      justifyContent: "flex-start",
                    }}
                  >
                    <FiBell size={15} /> View New Inquiries ({data?.kpis?.newInquiries ?? 0})
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Right Slide-Over Side Canvas Drawer for Lead Details */}
      {selectedInquiry && (
        <div
          className="sge-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedInquiry(null)}
        >
          <div className="sge-right-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="sge-right-drawer__head">
              <div>
                <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#c81e2b", textTransform: "uppercase" }}>
                  Lead Side Canvas
                </span>
                <h3 style={{ margin: "2px 0 0", fontSize: "1.18rem", color: "#0e223d" }}>
                  {selectedInquiry.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close inquiry details"
                onClick={() => setSelectedInquiry(null)}
                className="sge-icon-btn"
              >
                <FiX size={17} />
              </button>
            </div>

            <div className="sge-right-drawer__body" style={{ display: "grid", gap: "16px", alignContent: "start" }}>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a
                  href={`https://wa.me/${formatWaPhone(selectedInquiry.phone)}?text=${encodeURIComponent(
                    `Hello ${selectedInquiry.name}, thank you for contacting Shree Ganesh Engimach regarding ${selectedInquiry.product}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa btn--sm"
                  style={{ flex: 1 }}
                >
                  <FiMessageCircle size={14} /> WhatsApp
                </a>
                <a href={`tel:${selectedInquiry.phone}`} className="btn btn--ghost btn--sm" style={{ flex: 1 }}>
                  <FiPhone size={14} /> Call Now
                </a>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "8px",
                  fontSize: "0.9rem",
                  color: "#334155",
                  background: "#f8fafc",
                  padding: "16px",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div><strong>Phone:</strong> {selectedInquiry.phone}</div>
                <div><strong>Machine:</strong> {selectedInquiry.product}</div>
                <div><strong>Email:</strong> {selectedInquiry.email || "Not provided"}</div>
                <div><strong>Company:</strong> {selectedInquiry.company || "Not mentioned"}</div>
                <div><strong>Source:</strong> {selectedInquiry.source}</div>
                <div>
                  <strong>Received:</strong>{" "}
                  {new Date(selectedInquiry.createdAt).toLocaleString("en-IN")}
                </div>
                {selectedInquiry.message && (
                  <div><strong>Message:</strong> {selectedInquiry.message}</div>
                )}
              </div>

              <div>
                <label className="form-label">Lead Status</label>
                <select
                  className="form-input"
                  value={selectedInquiry.status}
                  disabled={savingDrawer}
                  onChange={(e) => updateDrawerInquiry({ status: e.target.value })}
                >
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">Internal Follow-up Notes</label>
                <textarea
                  rows={3}
                  className="form-input"
                  placeholder="Write quotation details or next follow-up reminder..."
                  value={drawerNotes}
                  onChange={(e) => setDrawerNotes(e.target.value)}
                />
                <button
                  type="button"
                  disabled={savingDrawer}
                  onClick={() => updateDrawerInquiry({ notes: drawerNotes })}
                  className="btn btn--navy btn--sm"
                  style={{ marginTop: "8px" }}
                >
                  <FiSave size={14} /> {savingDrawer ? "Saving..." : "Save Note"}
                </button>
              </div>

              <Link href="/admin/inquiries" className="btn btn--primary" style={{ justifyContent: "center" }}>
                Open Full Leads CRM →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
