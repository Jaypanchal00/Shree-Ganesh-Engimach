"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiLock, FiMail, FiArrowRight, FiArrowLeft } from "react-icons/fi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("shreeganeshengimach@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        router.replace("/admin");
        router.refresh();
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Network error while logging in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(155deg, #081528 0%, #0e223d 100%)",
        display: "grid",
        placeItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "min(430px, 100%)",
          background: "#ffffff",
          borderRadius: "18px",
          padding: "32px 28px",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.38)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "18px",
          }}
        >
          <span
            style={{
              background: "rgba(200, 30, 43, 0.1)",
              color: "#c81e2b",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "0.72rem",
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Admin Portal
          </span>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "#475569",
            }}
          >
            <FiArrowLeft size={14} /> Website
          </Link>
        </div>

        <h1
          style={{
            fontSize: "1.45rem",
            color: "#0e223d",
            marginBottom: "6px",
          }}
        >
          Shree Ganesh Engimach
        </h1>
        <p style={{ fontSize: "0.88rem", color: "#64748b", marginBottom: "22px" }}>
          Sign in to manage customer leads, machines, CNC spare parts &amp; gallery photos.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }}>
          <div>
            <label className="form-label" htmlFor="admin-email">
              Admin Email
            </label>
            <div style={{ position: "relative" }}>
              <FiMail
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
                id="admin-email"
                type="email"
                required
                className="form-input"
                style={{ paddingLeft: "38px" }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <div style={{ position: "relative" }}>
              <FiLock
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
                id="admin-password"
                type="password"
                required
                className="form-input"
                style={{ paddingLeft: "38px" }}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div
              style={{
                padding: "10px 12px",
                borderRadius: "9px",
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#991b1b",
                fontSize: "0.84rem",
                fontWeight: 600,
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn--primary"
            style={{ width: "100%", marginTop: "4px" }}
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
            {!loading && <FiArrowRight size={16} />}
          </button>
        </form>
      </div>
    </div>
  );
}
