"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiGrid,
  FiInbox,
  FiPackage,
  FiImage,
  FiExternalLink,
  FiLogOut,
  FiSettings,
  FiMenu,
  FiX,
  FiSearch,
  FiChevronsLeft,
  FiChevronsRight,
  FiPlus,
  FiArrowRight,
} from "react-icons/fi";

const navLinks = [
  { href: "/admin", label: "Overview", icon: FiGrid },
  { href: "/admin/inquiries", label: "Leads CRM", icon: FiInbox, showNewBadge: true },
  { href: "/admin/products", label: "Machines & Spares", icon: FiPackage },
  { href: "/admin/gallery", label: "Gallery", icon: FiImage },
  { href: "/admin/settings", label: "Settings & Health", icon: FiSettings },
];

interface SearchResultsPayload {
  newInquiriesCount?: number;
  inquiries?: { id: string; name: string; phone: string; product: string; status: string; href: string }[];
  products?: { id: string; name: string; category: string; image: string; price: string; href: string }[];
  gallery?: { id: string; title: string; category: string; src: string; href: string }[];
  settings?: { id: string; title: string; subtitle: string; href: string }[];
}

function getPageTitle(pathname: string | null): string {
  if (!pathname || pathname === "/admin") return "Dashboard Overview";
  if (pathname.startsWith("/admin/inquiries")) return "Customer Leads CRM";
  if (pathname.startsWith("/admin/products")) return "Machines & Spares Catalog";
  if (pathname.startsWith("/admin/gallery")) return "Workshop & Gallery Manager";
  if (pathname.startsWith("/admin/settings")) return "System Health & Settings";
  return "Admin Workspace";
}

export default function AdminNav({
  adminEmail,
  children,
}: {
  adminEmail?: string;
  children?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [newLeadsCount, setNewLeadsCount] = useState<number>(0);

  // Global search state
  const [globalQuery, setGlobalQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<SearchResultsPayload | null>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const fetchSearch = useCallback(async (q: string) => {
    setSearching(true);
    try {
      const res = await fetch(`/api/admin/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const json: SearchResultsPayload = await res.json();
        setResults(json);
        if (typeof json.newInquiriesCount === "number") {
          setNewLeadsCount(json.newInquiriesCount);
        }
      }
    } catch {
      // ignore search error
    } finally {
      setSearching(false);
    }
  }, []);

  // Load initial new leads badge count once
  useEffect(() => {
    fetchSearch("");
  }, [fetchSearch]);

  // Debounced live global search when typing
  useEffect(() => {
    const trimmed = globalQuery.trim();
    if (!searchOpen && !trimmed) return;
    const timer = setTimeout(() => {
      fetchSearch(trimmed);
    }, 220);
    return () => clearTimeout(timer);
  }, [globalQuery, searchOpen, fetchSearch]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Ctrl+K shortcut & click-outside to close dropdown
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const hasAnyResults = Boolean(
    (results?.inquiries?.length || 0) +
      (results?.products?.length || 0) +
      (results?.gallery?.length || 0) +
      (results?.settings?.length || 0)
  );

  return (
    <div className="sge-admin-shell">
      {/* Mobile Off-Canvas Backdrop */}
      <div
        className={`sge-sidebar-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Left Side Canvas */}
      <aside
        className={`sge-sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "is-open" : ""}`}
        aria-label="Admin Side Canvas"
      >
        <div className="sge-sidebar__brand">
          <Link href="/admin" className="sge-sidebar__logo">
            <span className="sge-sidebar__badge">SGE</span>
            <div className="sge-sidebar__brand-text">
              <strong>Shree Ganesh</strong>
              <span>Admin Side Canvas</span>
            </div>
          </Link>

          <button
            type="button"
            className="sge-icon-btn sge-sidebar__mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close side menu"
            style={{
              background: "rgba(255,255,255,0.1)",
              borderColor: "rgba(255,255,255,0.2)",
              color: "#ffffff",
            }}
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="sge-sidebar__body">
          <div>
            <div className="sge-sidebar__section-title">Workspace</div>
            <nav className="sge-sidebar__nav" aria-label="Admin Navigation">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname?.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={item.label}
                    className={`sge-sidebar__nav-link ${active ? "is-active" : ""}`}
                  >
                    <Icon size={18} style={{ flexShrink: 0 }} />
                    <span className="sge-sidebar__nav-label">{item.label}</span>
                    {item.showNewBadge && newLeadsCount > 0 && (
                      <span className="sge-sidebar__pill">{newLeadsCount}</span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <div className="sge-sidebar__section-title">Quick Shortcuts</div>
            <div className="sge-sidebar__nav">
              <Link
                href="/admin/products?new=1"
                title="Add New Machine"
                className="sge-sidebar__nav-link"
              >
                <FiPlus size={18} style={{ flexShrink: 0 }} />
                <span className="sge-sidebar__nav-label">Add Machine</span>
              </Link>
              <Link
                href="/"
                target="_blank"
                title="View Live Website"
                className="sge-sidebar__nav-link"
              >
                <FiExternalLink size={18} style={{ flexShrink: 0 }} />
                <span className="sge-sidebar__nav-label">Open Live Website</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="sge-sidebar__footer">
          {adminEmail && (
            <div className="sge-sidebar__user-box">
              <span>Signed in Admin</span>
              <strong>{adminEmail}</strong>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="sge-sidebar__footer-btn"
          >
            <FiLogOut size={17} style={{ flexShrink: 0 }} />
            <span className="sge-sidebar__footer-label">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="sge-admin-main">
        {/* Sticky Top Header with Global Search */}
        <header className="sge-admin-topbar">
          <div className="sge-topbar__left">
            <button
              type="button"
              className="sge-icon-btn sge-mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open side navigation"
            >
              <FiMenu size={18} />
            </button>

            <button
              type="button"
              className="sge-icon-btn sge-desktop-collapse-btn"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <FiChevronsRight size={17} /> : <FiChevronsLeft size={17} />}
            </button>

            <span
              style={{
                fontWeight: 800,
                fontSize: "0.96rem",
                color: "#0e223d",
                whiteSpace: "nowrap",
              }}
            >
              {getPageTitle(pathname)}
            </span>
          </div>

          {/* Universal Search Bar across all pages */}
          <div className="sge-topbar__search-wrap" ref={searchBoxRef}>
            <FiSearch
              size={16}
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#64748b",
                pointerEvents: "none",
              }}
            />
            <input
              ref={searchInputRef}
              type="search"
              aria-label="Global Admin Search"
              className="sge-topbar__search-input"
              placeholder="Search leads, machines, gallery, settings..."
              value={globalQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setGlobalQuery(e.target.value);
                setSearchOpen(true);
              }}
            />
            {globalQuery ? (
              <button
                type="button"
                aria-label="Clear global search"
                className="sge-search-clear-btn"
                onClick={() => {
                  setGlobalQuery("");
                  searchInputRef.current?.focus();
                }}
              >
                <FiX size={13} />
              </button>
            ) : (
              <span className="sge-topbar__kbd">Ctrl K</span>
            )}

            {searchOpen && (
              <div className="sge-search-dropdown" role="listbox">
                {searching && (
                  <div style={{ padding: "12px", fontSize: "0.84rem", color: "#64748b" }}>
                    Searching across leads, machines, gallery &amp; settings...
                  </div>
                )}

                {!searching && globalQuery.trim() && !hasAnyResults && (
                  <div style={{ padding: "16px", textAlign: "center", fontSize: "0.86rem", color: "#64748b" }}>
                    No matches found for &ldquo;{globalQuery.trim()}&rdquo;.
                  </div>
                )}

                {!searching && Boolean(results?.inquiries?.length) && (
                  <div>
                    <div className="sge-search-group-title">Customer Leads</div>
                    {results!.inquiries!.map((inq) => (
                      <Link
                        key={inq.id}
                        href={inq.href}
                        onClick={() => setSearchOpen(false)}
                        className="sge-search-hit"
                      >
                        <FiInbox size={15} style={{ color: "#c81e2b", flexShrink: 0 }} />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "0.86rem" }}>
                            {inq.name} · {inq.phone}
                          </div>
                          <div style={{ fontSize: "0.76rem", color: "#64748b" }}>
                            {inq.product} ({inq.status})
                          </div>
                        </div>
                        <FiArrowRight size={14} style={{ color: "#94a3b8" }} />
                      </Link>
                    ))}
                  </div>
                )}

                {!searching && Boolean(results?.products?.length) && (
                  <div>
                    <div className="sge-search-group-title">Machines &amp; Spares</div>
                    {results!.products!.map((prod) => (
                      <Link
                        key={prod.id}
                        href={prod.href}
                        onClick={() => setSearchOpen(false)}
                        className="sge-search-hit"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={prod.image}
                          alt={prod.name}
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "6px",
                            objectFit: "contain",
                            border: "1px solid #e2e8f0",
                            background: "#ffffff",
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "0.86rem" }}>{prod.name}</div>
                          <div style={{ fontSize: "0.76rem", color: "#64748b", textTransform: "capitalize" }}>
                            {prod.category} {prod.price ? `· ${prod.price}` : ""}
                          </div>
                        </div>
                        <FiArrowRight size={14} style={{ color: "#94a3b8" }} />
                      </Link>
                    ))}
                  </div>
                )}

                {!searching && Boolean(results?.gallery?.length) && (
                  <div>
                    <div className="sge-search-group-title">Gallery Photos</div>
                    {results!.gallery!.map((gal) => (
                      <Link
                        key={gal.id}
                        href={gal.href}
                        onClick={() => setSearchOpen(false)}
                        className="sge-search-hit"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={gal.src}
                          alt={gal.title}
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "6px",
                            objectFit: "cover",
                            border: "1px solid #e2e8f0",
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "0.86rem" }}>{gal.title}</div>
                          <div style={{ fontSize: "0.76rem", color: "#64748b" }}>{gal.category}</div>
                        </div>
                        <FiArrowRight size={14} style={{ color: "#94a3b8" }} />
                      </Link>
                    ))}
                  </div>
                )}

                {!searching && Boolean(results?.settings?.length) && (
                  <div>
                    <div className="sge-search-group-title">
                      {globalQuery.trim() ? "Settings & Tools" : "Quick Jump to Settings"}
                    </div>
                    {results!.settings!.map((st) => (
                      <Link
                        key={st.id}
                        href={st.href}
                        onClick={() => setSearchOpen(false)}
                        className="sge-search-hit"
                      >
                        <FiSettings size={15} style={{ color: "#0e223d", flexShrink: 0 }} />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "0.86rem" }}>{st.title}</div>
                          <div style={{ fontSize: "0.76rem", color: "#64748b" }}>{st.subtitle}</div>
                        </div>
                        <FiArrowRight size={14} style={{ color: "#94a3b8" }} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
            <Link
              href="/admin/products?new=1"
              className="btn btn--primary btn--sm"
              style={{ minHeight: "38px", padding: "0 14px", fontSize: "0.82rem" }}
            >
              <FiPlus size={14} /> Add Machine
            </Link>
          </div>
        </header>

        <main className="sge-admin-content">{children}</main>
      </div>
    </div>
  );
}
