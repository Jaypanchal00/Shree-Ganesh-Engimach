import type { Metadata } from "next";
import AboutClient from "./AboutClient";

const BASE_URL = "https://shreeganeshengimach.com";

export const metadata: Metadata = {
  title: "About Us | Shree Ganesh Engimach - Manufacturer in Odhav, Ahmedabad",
  description:
    "Shree Ganesh Engimach (Proprietor: Panchal Rahul Kirtibhai) in Odhav, Ahmedabad manufactures and supplies filling machines, capping machines, washing machines, labeling machines and CNC spare parts.",
  keywords: [
    "about Shree Ganesh Engimach",
    "packaging machine manufacturer Ahmedabad",
    "bottle filling machine company Gujarat",
    "Shree Ganesh Engimach Odhav Ahmedabad",
  ],
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    title: "About Us | Shree Ganesh Engimach",
    description:
      "Manufacturer of filling machine parts, filling machines, bottle washing, sealing and labeling machines in Odhav, Ahmedabad.",
    url: `${BASE_URL}/about`,
    images: [
      {
        url: `${BASE_URL}/Factory1.jpeg`,
        width: 1280,
        height: 720,
        alt: "Shree Ganesh Engimach Manufacturing Facility Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Shree Ganesh Engimach",
    description: "Manufacturer of bottle packaging machines and CNC spare parts in Odhav, Ahmedabad.",
    images: [`${BASE_URL}/Factory1.jpeg`],
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${BASE_URL}/about#webpage`,
  url: `${BASE_URL}/about`,
  name: "About Shree Ganesh Engimach",
  description:
    "Verified company profile of Shree Ganesh Engimach — Proprietorship manufacturing filling, capping, washing, sealing, labeling machines and spare parts in Odhav, Ahmedabad.",
  isPartOf: { "@id": `${BASE_URL}/#website` },
  about: { "@id": `${BASE_URL}/#organization` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "About Us", item: `${BASE_URL}/about` },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutClient />
    </>
  );
}
