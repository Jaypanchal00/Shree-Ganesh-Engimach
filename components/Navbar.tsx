"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiPhone, FiMail, FiMapPin, FiShield, FiChevronDown, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const megaProducts = [
  { href: "/products/im-2855545201373", title: "40 BPM Servo Filling", spec: "₹ 6,50,000 · Automatic", img: "/im-products/im-2855545201373-1.png" },
  { href: "/products/im-2855586136191", title: "100 BPM Bottle Filling", spec: "₹ 4,10,000 · 2 HP Electric", img: "/im-products/im-2855586136191-1.png" },
  { href: "/products/im-2855711243673", title: "4-Head ROPP Cap Sealing", spec: "₹ 4,50,000 · 40 BPM", img: "/im-products/im-2855711243673-1.jpeg" },
  { href: "/products/im-2855711241762", title: "Screw Head Capping", spec: "₹ 2,40,000 · 2000 BPH", img: "/im-products/im-2855711241762-1.jpg" },
  { href: "/products/im-2855711243862", title: "Induction Cap Sealing", spec: "₹ 4,00,000 · Automatic", img: "/im-products/im-2855711243862-1.jpg" },
  { href: "/products/im-2855586136288", title: "Glass Bottle Washing", spec: "₹ 2,60,000 · 100 BPM", img: "/im-products/im-2855586136288-1.jpeg" },
  { href: "/products/im-2855586156597", title: "Sticker Labelling Machine", spec: "₹ 2,80,000 · 80 BPM", img: "/im-products/im-2855586156597-1.png" },
  { href: "/products/im-2855711243973", title: "Double Sided Labelling", spec: "₹ 5,00,000 · PET Bottles", img: "/im-products/im-2855711243973-1.jpg" },
  { href: "/products/im-2855711243573", title: "Cap Elevator Conveyors", spec: "₹ 80,000 – ₹ 1,20,000", img: "/im-products/im-2855711243573-1.jpg" },
  { href: "/products/im-2855711240888", title: "SS Visual Inspection Table", spec: "₹ 2,20,000 · Pharma Grade", img: "/im-products/im-2855711240888-1.jpg" },
  { href: "/products/im-2855711242991", title: "Dry Powder Auger Filling", spec: "₹ 3,50,000 · 500 g", img: "/im-products/im-2855711242991-1.jpg" },
  { href: "/products#spare-parts", title: "All Spare Parts & Heads", spec: "ROPP · Screw · Star Plates", img: "/im-products/im-2855598387955-1.png" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const drawerOpen = openPath === pathname;
  const setDrawerOpen = (open: boolean) => setOpenPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Utility Strip */}
      <div className="topbar">
        <div className="container topbar__inner">
          <span>
            <FiShield className="icon icon--sm" />
            Shree Ganesh Engimach · GST: 24FGYPP3784D1ZQ
          </span>
          <span className="topbar__loc">
            <FiMapPin className="icon icon--sm" />
            Rameshwar Ind. Estate, Odhav, Ahmedabad
          </span>
          <span className="topbar__right">
            <a href="mailto:shreeganeshengimach@gmail.com">
              <FiMail className="icon icon--sm" />
              shreeganeshengimach@gmail.com
            </a>
            <a href="tel:+919725397262">
              <FiPhone className="icon icon--sm" />
              +91&nbsp;97253&nbsp;97262
            </a>
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header__inner">
          <Link className="brand" href="/" aria-label="Shree Ganesh Engimach home">
            <Image
              src="/main-logo-v2.png"
              alt="Shree Ganesh Engimach — Bottle Packaging Machines & Spare Parts"
              width={220}
              height={60}
              priority
              style={{ width: "auto", height: "50px" }}
            />
          </Link>

          <nav className="nav" aria-label="Primary">
            <Link className="nav__link" href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            <Link className="nav__link" href="/about" aria-current={pathname === "/about" ? "page" : undefined}>
              About Us
            </Link>

            {/* 4-Column Machinery Mega Menu */}
            <div className="nav__item nav__item--mega">
              <Link
                className="nav__link"
                href="/products"
                aria-current={pathname.startsWith("/products") ? "page" : undefined}
              >
                Machinery <FiChevronDown className="icon icon--xs" />
              </Link>
              <div className="mega">
                <div className="mega__grid">
                  {megaProducts.map((item) => (
                    <Link key={item.href + item.title} className="mega__item" href={item.href}>
                      <span className="mega__thumb">
                        <Image src={item.img} alt={item.title} fill sizes="54px" style={{ objectFit: "contain", padding: "4px" }} />
                      </span>
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.spec}</small>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mega__footer">
                  <span style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                    Need help sizing a bottling line? Share your bottle volume &amp; target BPH for a custom machine recommendation.
                  </span>
                  <div className="btn-row">
                    <Link className="btn btn--ghost btn--sm" href="/products">
                      Browse All 53+ Products
                    </Link>
                    <Link className="btn btn--primary btn--sm" href="/contact">
                      Request Quote <FiArrowRight className="icon" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                className="nav__link"
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <a
              className="icon-btn icon-btn--wa"
              href="https://wa.me/919725397262?text=Hello%2C%20I%20contacted%20you%20through%20shreeganeshengimach.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us"
            >
              <FaWhatsapp className="icon" />
            </a>
            <Link className="btn btn--primary btn--sm header__quote" href="/contact">
              Get Quote <FiArrowRight className="icon" />
            </Link>
            <button
              className="icon-btn menu-toggle"
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <FiMenu className="icon" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="drawer"
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="drawer__panel">
            <div className="drawer__head">
              <div
                style={{
                  background: "#ffffff",
                  padding: "6px 12px",
                  borderRadius: "10px",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                <Image
                  src="/main-logo-v2.png"
                  alt="Shree Ganesh Engimach"
                  width={180}
                  height={48}
                  style={{ width: "auto", height: "42px" }}
                />
              </div>
              <button
                className="icon-btn"
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
              >
                <FiX className="icon" />
              </button>
            </div>

            <nav className="drawer__nav" aria-label="Mobile">
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
                Home
              </Link>
              <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
                About Us
              </Link>
              <details className="drawer__group">
                <summary>
                  Machinery &amp; Spares <FiChevronDown className="icon icon--xs" />
                </summary>
                <div>
                  <Link href="/products" onClick={() => setDrawerOpen(false)}>All Machines &amp; Spares</Link>
                  <Link href="/products#filling" onClick={() => setDrawerOpen(false)}>Filling Machines</Link>
                  <Link href="/products#capping" onClick={() => setDrawerOpen(false)}>Capping Machines</Link>
                  <Link href="/products#sealing" onClick={() => setDrawerOpen(false)}>Sealing Machines</Link>
                  <Link href="/products#washing" onClick={() => setDrawerOpen(false)}>Bottle Washing Machines</Link>
                  <Link href="/products#labeling" onClick={() => setDrawerOpen(false)}>Labeling Machines</Link>
                  <Link href="/products#material-handling" onClick={() => setDrawerOpen(false)}>Conveyors &amp; Inspection</Link>
                  <Link href="/products#spare-parts" onClick={() => setDrawerOpen(false)}>Spare Parts</Link>
                </div>
              </details>
              <Link href="/infrastructure" aria-current={pathname === "/infrastructure" ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
                Infrastructure
              </Link>
              <Link href="/gallery" aria-current={pathname === "/gallery" ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
                Gallery
              </Link>
              <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
                Contact
              </Link>
            </nav>

            <div className="drawer__cta">
              <Link className="btn btn--primary btn--block" href="/contact" onClick={() => setDrawerOpen(false)}>
                Get Quote <FiArrowRight className="icon" />
              </Link>
              <a
                className="btn btn--wa btn--block"
                href="https://wa.me/919725397262?text=Hello%2C%20I%20contacted%20you%20through%20shreeganeshengimach.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="icon" /> WhatsApp Us
              </a>
              <a className="drawer__contact" href="tel:+919725397262">
                <FiPhone className="icon icon--sm" /> +91&nbsp;97253&nbsp;97262
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
