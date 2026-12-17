import type { Metadata } from "next";
import Link from "next/link";
import { FiHome, FiInfo, FiLayers, FiGrid, FiCamera, FiPhone, FiShield, FiFileText, FiArrowRight } from "react-icons/fi";
import { getPublicProducts } from "@/lib/data";
import { BASE_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Sitemap | Shree Ganesh Engimach - All Packaging Machines & Pages",
  description:
    "Complete HTML sitemap of Shree Ganesh Engimach: explore all 53 bottle packaging machines, CNC spare parts, categories, and company pages.",
  alternates: {
    canonical: `${BASE_URL}/sitemap-html`,
  },
};

export default async function HTMLSitemap() {
  const products = await getPublicProducts();
  const mainLinks = [
    { label: "Home", href: "/", icon: <FiHome /> },
    { label: "All Products (53)", href: "/products", icon: <FiLayers /> },
    { label: "About Us & Company Factsheet", href: "/about", icon: <FiInfo /> },
    { label: "Infrastructure & Workshop", href: "/infrastructure", icon: <FiGrid /> },
    { label: "Workshop & Machinery Gallery", href: "/gallery", icon: <FiCamera /> },
    { label: "Contact & Get a Quote", href: "/contact", icon: <FiPhone /> },
    { label: "Privacy Policy", href: "/privacy-policy", icon: <FiShield /> },
    { label: "Terms of Use", href: "/terms", icon: <FiFileText /> },
    { label: "XML Sitemap", href: "/sitemap.xml", icon: <FiFileText /> },
  ];

  const categoryLinks = [
    { label: "Filling Machines", href: "/products#filling" },
    { label: "Capping Machines", href: "/products#capping" },
    { label: "Sealing Machines", href: "/products#sealing" },
    { label: "Washing Machines", href: "/products#washing" },
    { label: "Labeling Machines", href: "/products#labeling" },
    { label: "Conveyors & Inspection", href: "/products#material-handling" },
    { label: "CNC Spare Parts", href: "/products#spare-parts" },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">Sitemap</span>
          </div>
          <p className="eyebrow">Directory · All Pages &amp; Machinery</p>
          <h1>Website Sitemap</h1>
          <p className="muted" style={{ maxWidth: "560px", fontSize: "1.02rem", marginBottom: 0 }}>
            Direct links to all pages, machinery categories, and {products.length} product specification sheets.
          </p>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container" style={{ display: "grid", gap: "24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            <div style={{ background: "#ffffff", padding: "26px", borderRadius: "14px", border: "1px solid var(--border)" }}>
              <h2 style={{ fontSize: "1.18rem", color: "var(--navy)", marginBottom: "16px" }}>Main Pages</h2>
              <ul style={{ display: "grid", gap: "11px" }}>
                {mainLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} style={{ display: "inline-flex", alignItems: "center", gap: "10px", color: "var(--muted)", fontWeight: 500 }}>
                      <span style={{ color: "var(--crimson)" }}>{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ background: "#ffffff", padding: "26px", borderRadius: "14px", border: "1px solid var(--border)" }}>
              <h2 style={{ fontSize: "1.18rem", color: "var(--navy)", marginBottom: "16px" }}>Machinery Categories</h2>
              <ul style={{ display: "grid", gap: "11px" }}>
                {categoryLinks.map((cat) => (
                  <li key={cat.href}>
                    <Link href={cat.href} style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--muted)", fontWeight: 500 }}>
                      <FiArrowRight size={14} style={{ color: "var(--crimson)" }} />
                      <span>{cat.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ background: "#ffffff", padding: "28px", borderRadius: "14px", border: "1px solid var(--border)" }}>
            <h2 style={{ fontSize: "1.22rem", color: "var(--navy)", marginBottom: "18px" }}>
              All Machines &amp; CNC Spare Parts ({products.length})
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "10px 20px" }}>
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  style={{ fontSize: "0.9rem", color: "var(--navy)", fontWeight: 500, padding: "4px 0" }}
                >
                  • {product.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
