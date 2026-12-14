import type { Metadata } from "next";

const BASE_URL = "https://shreeganeshengimach.com";

export const metadata: Metadata = {
  title: "Manufacturing Infrastructure | Shree Ganesh Engimach - CNC Machining & Odhav Unit",
  description:
    "Explore Shree Ganesh Engimach's single manufacturing unit at Odhav, Ahmedabad with in-house CNC machining, quality inspection, TIG/MIG welding, and dispatch capabilities.",
  keywords: [
    "packaging machine manufacturing facility Ahmedabad",
    "CNC machining center Gujarat",
    "industrial factory GIDC Ahmedabad",
    "bottle machine production unit India",
    "quality control lab packaging machinery",
  ],
  alternates: {
    canonical: `${BASE_URL}/infrastructure`,
  },
  openGraph: {
    title: "Manufacturing Infrastructure | Shree Ganesh Engimach",
    description:
      "Single Odhav, Ahmedabad unit with in-house CNC machining, quality testing, and stainless-steel fabrication.",
    url: `${BASE_URL}/infrastructure`,
    images: [
      {
        url: `${BASE_URL}/Factory1.jpeg`,
        width: 1200,
        height: 630,
        alt: "Shree Ganesh Engimach Manufacturing Facility - CNC Machining Center Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manufacturing Infrastructure | Shree Ganesh Engimach",
    description: "In-house CNC machining, quality testing & fabrication unit in Odhav, Ahmedabad.",
    images: [`${BASE_URL}/Factory1.jpeg`],
  },
};

const infrastructureSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/infrastructure#webpage`,
  url: `${BASE_URL}/infrastructure`,
  name: "Manufacturing Infrastructure - Shree Ganesh Engimach",
  description: "Integrated manufacturing unit at Odhav, Ahmedabad with CNC machining, quality testing and fabrication capabilities.",
  isPartOf: { "@id": `${BASE_URL}/#website` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Infrastructure", item: `${BASE_URL}/infrastructure` },
    ],
  },
};

import InfrastructureClient from "./InfrastructureClient";

export default function InfrastructurePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(infrastructureSchema) }}
      />
      <InfrastructureClient />
    </>
  );
}
