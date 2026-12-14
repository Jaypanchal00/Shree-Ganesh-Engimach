import Link from "next/link";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";

export default function InquiryCTA() {
  return (
    <section className="sge-cta-wrap" aria-label="Request Machinery Quote">
      <div className="container">
        <div className="sge-cta-card">
          <div>
            <p className="eyebrow" style={{ color: "#f59e0b" }}>
              Direct Factory Inquiry · Odhav, Ahmedabad
            </p>
            <h2>
              Share your bottle size, liquid type and BPH speed for a direct factory quote.
            </h2>
            <p>
              Whether you need a single capping machine, CNC spare change parts or a synchronized washing-filling-labeling line, our engineering team responds with technical specs and pricing.
            </p>
          </div>
          <div className="btn-row" style={{ flexShrink: 0 }}>
            <Link className="btn btn--primary" href="/contact">
              Get a Quote
              <FiArrowRight className="icon" />
            </Link>
            <a
              className="btn btn--wa"
              href="https://wa.me/919725397262?text=Hello%2C%20I%20would%20like%20a%20factory%20quotation%20for%20bottle%20packaging%20machinery."
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiMessageCircle className="icon" />
              WhatsApp +91 97253 97262
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
