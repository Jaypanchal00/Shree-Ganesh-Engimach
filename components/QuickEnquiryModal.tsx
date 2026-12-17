"use client";

import { useEffect, useState, useCallback } from "react";
import {
  FiX,
  FiArrowRight,
  FiShield,
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiPhone,
  FiMessageCircle,
} from "react-icons/fi";

const SESSION_KEY = "sge_quick_enquiry_seen";

const machineOptions = [
  "Complete Bottle Packaging Line",
  "Liquid / Piston Filling Machine",
  "ROPP / Screw Capping Machine",
  "Rotary Bottle Washing Machine",
  "Induction Foil Sealing Machine",
  "Sticker / Wrap-Around Labeling",
  "CNC Spare Parts (Capping Head / Star Wheel)",
  "Other Custom Requirement",
];

export default function QuickEnquiryModal() {
  const [open, setOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState("/im-products/im-2855711243673-1.jpeg");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(machineOptions[0]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const closeModal = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage failures in private browsing
    }
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and phone / WhatsApp number.");
      return;
    }

    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          product,
          source: "quick-enquiry",
          message: `Quick Enquiry popup callback request for: ${product}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // Ignore storage failures
        }
      } else {
        setErrorMsg(
          data?.error ||
            "Could not submit right now. Please message us on WhatsApp directly."
        );
      }
    } catch {
      setErrorMsg("Connection issue while sending. Please message us on WhatsApp directly.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  const waHref = `https://wa.me/919725397262?text=${encodeURIComponent(
    `Hello Shree Ganesh Engimach, my name is ${name || "Interested Buyer"} (${phone || "Callback Requested"}). I want details & price for: ${product}.`
  )}`;

  return (
    <div
      className="sge-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sge-quick-enquiry-title"
      onClick={closeModal}
    >
      <div className="sge-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="sge-modal__close"
          onClick={closeModal}
          aria-label="Close quick enquiry popup"
        >
          <FiX size={18} />
        </button>

        {/* Left: Steel Navy Brand & Machine Showcase */}
        <div className="sge-modal__left">
          <div>
            <p className="eyebrow eyebrow--sm" style={{ color: "#f59e0b", marginBottom: "10px" }}>
              Odhav, Ahmedabad · GST Verified
            </p>
            <div className="sge-modal__imgbox">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt="Automatic 4-Head Rotary ROPP Capping Machine by Shree Ganesh Engimach"
                width={340}
                height={255}
                loading="eager"
                decoding="async"
                onError={() => setImgSrc("/real-filling-machine.jpeg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "10px",
                  display: "block",
                }}
              />
            </div>
          </div>

          <ul className="sge-modal__trust">
            <li>
              <FiMapPin size={16} />
              <span>Single Works: Shed No 22/A, Odhav, Ahmedabad</span>
            </li>
            <li>
              <FiShield size={16} />
              <span>SS 304 / 316L Build &amp; CNC Machined Precision</span>
            </li>
            <li>
              <FiClock size={16} />
              <span>Same-Day Direct Factory Quotation</span>
            </li>
          </ul>
        </div>

        {/* Right: Quick Enquiry Form */}
        <div className="sge-modal__right">
          {!submitted ? (
            <>
              <p className="eyebrow" style={{ marginBottom: "8px" }}>
                Quick Enquiry
              </p>
              <h2 id="sge-quick-enquiry-title">
                Get the right bottle packaging machine, with factory pricing.
              </h2>
              <p className="sge-modal__sub">
                Leave your phone number — our Ahmedabad engineering team will call you back with specs &amp; quotation.
              </p>

              <form onSubmit={handleSubmit} className="sge-modal__form">
                <div className="sge-modal__field">
                  <label htmlFor="sge-qe-name">Name *</label>
                  <input
                    id="sge-qe-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="sge-modal__field">
                  <label htmlFor="sge-qe-phone">Phone / WhatsApp *</label>
                  <input
                    id="sge-qe-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="sge-modal__field">
                  <label htmlFor="sge-qe-product">Machine Required</label>
                  <select
                    id="sge-qe-product"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                  >
                    {machineOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sge-modal__field">
                  <label htmlFor="sge-qe-email">Email (optional)</label>
                  <input
                    id="sge-qe-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div className="sge-modal__error">
                    <p>{errorMsg}</p>
                    <a href={waHref} target="_blank" rel="noopener noreferrer">
                      <FiMessageCircle size={15} /> Send via WhatsApp instead
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={loading}
                  style={{ width: "100%", marginTop: "4px" }}
                >
                  {loading ? "Sending Request..." : "Request a Call Back"}
                  {!loading && <FiArrowRight className="icon" />}
                </button>
              </form>

              <div className="sge-modal__alt">
                <a href="tel:+919725397262">
                  <FiPhone size={14} /> +91 97253 97262
                </a>
                <span>·</span>
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  <FiMessageCircle size={14} /> WhatsApp Direct
                </a>
              </div>
            </>
          ) : (
            <div className="sge-modal__success">
              <div className="sge-modal__success-icon">
                <FiCheckCircle size={32} />
              </div>
              <h3>Enquiry Received!</h3>
              <p>
                Thank you, <strong>{name}</strong>. Our engineering team at Shree Ganesh Engimach will call you shortly on{" "}
                <strong>{phone}</strong>.
              </p>
              <div className="btn-row" style={{ justifyContent: "center", width: "100%" }}>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa"
                >
                  <FiMessageCircle size={16} /> Message on WhatsApp
                </a>
                <button type="button" className="btn btn--ghost" onClick={closeModal}>
                  Back to Website
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
