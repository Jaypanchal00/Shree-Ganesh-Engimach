"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FiSearch,
  FiDownload,
  FiTrash2,
  FiMessageCircle,
  FiPhone,
  FiSave,
  FiX,
} from "react-icons/fi";

type InquiryRow = {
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
};

const STATUSES = ["all", "New", "Called", "Quoted", "Won", "Closed"];

function InquiriesInner() {
  const searchParams = useSearchParams();
  const qFromUrl = searchParams.get("q") || "";
  const statusFromUrl = searchParams.get("status") || "all";

  const [rows, setRows] = useState<InquiryRow[]>([]);
  const [dbConnected, setDbConnected] = useState(true);
  const [statusFilter, setStatusFilter] = useState(() =>
    STATUSES.includes(statusFromUrl) ? statusFromUrl : "all"
  );
  const [search, setSearch] = useState(qFromUrl);
  const [loading, setLoading] = useState(true);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    if (qFromUrl) setSearch(qFromUrl);
  }, [qFromUrl]);

  useEffect(() => {
    if (statusFromUrl && STATUSES.includes(statusFromUrl)) {
      setStatusFilter(statusFromUrl);
    }
  }, [statusFromUrl]);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search.trim()) params.set("q", search.trim());
      const res = await fetch(`/api/admin/inquiries?${params.toString()}`);
      const json = await res.json();
      setDbConnected(Boolean(json.dbConnected));
      const list: InquiryRow[] = json.inquiries || [];
      setRows(list);
      const drafts: Record<string, string> = {};
      for (const r of list) drafts[r._id] = r.notes || "";
      setNotesDraft(drafts);
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const updateRow = async (
    id: string,
    payload: { status?: string; notes?: string }
  ) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        await loadInquiries();
      }
    } finally {
      setSavingId(null);
    }
  };

  const deleteRow = async (id: string) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    await loadInquiries();
  };

  const exportUrl = `/api/admin/inquiries?format=csv&status=${encodeURIComponent(
    statusFilter
  )}&q=${encodeURIComponent(search.trim())}`;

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
            Customer Leads &amp; Follow-Ups
          </p>
          <h1 style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.9rem)", margin: 0, color: "#0e223d" }}>
            Inquiries CRM ({rows.length})
          </h1>
        </div>
        <a
          href={exportUrl}
          className="btn btn--navy"
          style={{ minHeight: "42px", padding: "0 18px" }}
        >
          <FiDownload size={15} /> Export CSV (Excel)
        </a>
      </div>

      {/* Filters & Search */}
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
            placeholder="Search name, phone, company or machine..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              className="sge-search-clear-btn"
              onClick={() => setSearch("")}
            >
              <FiX size={13} />
            </button>
          )}
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`chip ${statusFilter === st ? "is-active" : ""}`}
            >
              {st === "all" ? "All Leads" : st}
            </button>
          ))}
        </div>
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
            fontSize: "0.9rem",
            fontWeight: 600,
          }}
        >
          MongoDB is not connected yet. Add <code>MONGODB_URI</code> in <code>.env.local</code> and Vercel Environment Variables to store and manage customer inquiries here.
        </div>
      )}

      {loading ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          Loading inquiries...
        </div>
      ) : rows.length === 0 ? (
        <div className="sge-admin-card" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          No inquiries match the selected filters.
          {(search || statusFilter !== "all") && (
            <div style={{ marginTop: "12px" }}>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
              >
                Reset Search &amp; Filters
              </button>
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: "grid", gap: "14px" }}>
          {rows.map((row) => {
            const waText = `Hello ${row.name}, thank you for contacting Shree Ganesh Engimach regarding ${row.product}.`;
            const cleanDigits = row.phone.replace(/\D/g, "");
            const waPhone = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;

            return (
              <div
                key={row._id}
                className="sge-admin-card"
                style={{
                  padding: "18px 20px",
                  display: "grid",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "14px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <strong style={{ fontSize: "1.05rem", color: "#0e223d" }}>
                        {row.name}
                      </strong>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: "999px",
                          background: "#eff6ff",
                          color: "#1e40af",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                        }}
                      >
                        {row.source}
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "#64748b" }}>
                        {new Date(row.createdAt).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div style={{ marginTop: "4px", fontSize: "0.9rem", color: "#334155" }}>
                      <strong>Phone:</strong> {row.phone}
                      {row.email ? ` · Email: ${row.email}` : ""}
                      {row.company ? ` · Company: ${row.company}` : ""}
                    </div>
                    <div style={{ marginTop: "4px", fontSize: "0.88rem", color: "#c81e2b", fontWeight: 700 }}>
                      Interest: {row.product}
                    </div>
                    {row.message && (
                      <p style={{ margin: "6px 0 0", fontSize: "0.88rem", color: "#475569" }}>
                        {row.message}
                      </p>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <a
                      href={`tel:${row.phone}`}
                      className="btn btn--ghost btn--sm"
                      style={{ minHeight: "36px", padding: "0 12px" }}
                    >
                      <FiPhone size={14} /> Call
                    </a>
                    {waPhone && (
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(waText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--wa btn--sm"
                        style={{ minHeight: "36px", padding: "0 12px" }}
                      >
                        <FiMessageCircle size={14} /> WhatsApp
                      </a>
                    )}
                    <select
                      aria-label={`Status for ${row.name}`}
                      value={row.status}
                      disabled={savingId === row._id}
                      onChange={(e) => updateRow(row._id, { status: e.target.value })}
                      style={{
                        height: "36px",
                        padding: "0 10px",
                        borderRadius: "8px",
                        border: "1px solid #cbd5e1",
                        fontWeight: 700,
                        fontSize: "0.84rem",
                        color: "#0e223d",
                      }}
                    >
                      {STATUSES.filter((s) => s !== "all").map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteRow(row._id)}
                      aria-label={`Delete inquiry from ${row.name}`}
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
                      <FiTrash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Follow-up notes */}
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    type="text"
                    className="form-input"
                    style={{ padding: "8px 12px", fontSize: "0.86rem" }}
                    placeholder="Add internal follow-up note (e.g., Quoted Rs. 2.5L + GST, follow up Friday)..."
                    value={notesDraft[row._id] ?? ""}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [row._id]: e.target.value }))
                    }
                  />
                  <button
                    type="button"
                    disabled={savingId === row._id}
                    onClick={() =>
                      updateRow(row._id, { notes: notesDraft[row._id] ?? "" })
                    }
                    className="btn btn--navy btn--sm"
                    style={{ minHeight: "38px", padding: "0 14px", flexShrink: 0 }}
                  >
                    <FiSave size={14} /> Save Note
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function InquiriesClient() {
  return (
    <Suspense fallback={<div className="sge-admin-card" style={{ padding: "40px", textAlign: "center" }}>Loading Leads CRM...</div>}>
      <InquiriesInner />
    </Suspense>
  );
}
