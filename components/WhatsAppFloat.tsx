"use client";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919725397262?text=Hello%2C%20I%20am%20interested%20in%20your%20bottle%20packaging%20machines.%20Please%20share%20more%20details."
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <FaWhatsapp className="icon" />
      <span>WhatsApp</span>
    </a>
  );
}
