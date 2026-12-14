import Link from "next/link";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin, FiAward } from "react-icons/fi";
import { FaIndustry } from "react-icons/fa";

const productLinks = [
  { href: "/products/im-2855545201373", label: "Automatic Servo Filling" },
  { href: "/products/im-2855586136191", label: "100 BPM Bottle Filling" },
  { href: "/products/im-2855711243673", label: "4-Head ROPP Cap Sealing" },
  { href: "/products/im-2855711241762", label: "Screw Head Capping" },
  { href: "/products/im-2855711243862", label: "Induction Cap Sealing" },
  { href: "/products/im-2855586136288", label: "Glass Bottle Washing" },
  { href: "/products/im-2855586156597", label: "Sticker Labelling Machine" },
  { href: "/products/im-2855711242991", label: "Dry Powder Auger Filling" },
  { href: "/products#material-handling", label: "Conveyors & Inspection Tables" },
  { href: "/products#spare-parts", label: "Precision Spare Parts" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/infrastructure", label: "Infrastructure & QC" },
  { href: "/gallery", label: "Factory Gallery" },
  { href: "/products", label: "All Products" },
  { href: "/contact", label: "Contact & Quote" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Column 1: Brand */}
        <div className="footer__brand">
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "#ffffff",
              padding: "10px 16px",
              borderRadius: "12px",
              marginBottom: "18px",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.28)",
            }}
          >
            <Image
              src="/main-logo-v2.png"
              alt="Shree Ganesh Engimach"
              width={240}
              height={66}
              style={{ width: "auto", height: "58px", marginBottom: 0 }}
            />
          </Link>
          <p>
            Shree Ganesh Engimach is a manufacturer &amp; supplier of automatic bottle filling, capping, washing, sealing, labeling machines and precision CNC spare parts from our single manufacturing unit in Odhav, Ahmedabad.
          </p>
          <Link className="iso-badge" href="/about">
            <FiAward className="icon" />
            <span>
              <strong>Proprietor: Panchal Rahul Kirtibhai</strong>
              <small>GSTIN: 24FGYPP3784D1ZQ · Single Works in Odhav, Ahmedabad</small>
            </span>
          </Link>
        </div>

        {/* Column 2: Products */}
        <div>
          <h2 className="footer__title">Products</h2>
          <ul className="footer__list">
            {productLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Company */}
        <div>
          <h2 className="footer__title">Company</h2>
          <ul className="footer__list">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Talk to us */}
        <div>
          <h2 className="footer__title">Talk to us</h2>
          <ul className="footer__contact">
            <li>
              <FiPhone className="icon icon--sm" />
              <a href="tel:+919725397262">+91&nbsp;97253&nbsp;97262</a>
            </li>
            <li>
              <FiMail className="icon icon--sm" />
              <a href="mailto:shreeganeshengimach@gmail.com">shreeganeshengimach@gmail.com</a>
            </li>
            <li>
              <FaIndustry className="icon icon--sm" />
              <span>
                <strong>Manufacturing Works</strong>
                Shed No 22/A, Rameshwar Ind. Estate, Near Jay Chemical, Odhav, Ahmedabad – 382415, Gujarat, India
              </span>
            </li>
            <li>
              <FiMapPin className="icon icon--sm" />
              <span>
                <strong>Business Hours</strong>
                Mon – Sat: 9:00 AM – 6:00 PM IST
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Shree Ganesh Engimach. All rights reserved.</span>
        <span>
          Ahmedabad, Gujarat, India · <Link href="/sitemap-html">Sitemap</Link> ·{" "}
          <a href="/sitemap.xml">XML Sitemap</a>
        </span>
      </div>
    </footer>
  );
}
