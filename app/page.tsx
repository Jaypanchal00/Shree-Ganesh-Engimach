import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TurnkeyLineFlow from "@/components/home/TurnkeyLineFlow";
import ProductsSection from "@/components/home/ProductsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ApplicationsSection from "@/components/home/ApplicationsSection";
import SparesSpotlight from "@/components/home/SparesSpotlight";
import TrustAndFaqSection from "@/components/home/TrustAndFaqSection";
import InquiryCTA from "@/components/home/InquiryCTA";

const BASE_URL = "https://shreeganeshengimach.com";

export const metadata: Metadata = {
  title: "Shree Ganesh Engimach | Bottle Packaging Machines & Spare Parts in Ahmedabad",
  description:
    "Shree Ganesh Engimach — manufacturer and supplier of bottle filling machines, capping machines, labeling machines, bottle washing machines & CNC spare parts in Odhav, Ahmedabad, Gujarat.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Shree Ganesh Engimach | Bottle Packaging Machines & Spare Parts",
    description:
      "Manufacturer of bottle filling, capping, washing, sealing & labeling machines in Odhav, Ahmedabad. Call: +91 97253 97262",
    url: BASE_URL,
    images: [
      {
        url: `${BASE_URL}/Factory1.jpeg`,
        width: 1280,
        height: 720,
        alt: "Shree Ganesh Engimach - Bottle Packaging Machines Manufacturer Ahmedabad",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Shree Ganesh Engimach's manufacturing factory located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Shree Ganesh Engimach operates from its single integrated unit at Shed No 22/A, Rameshwar Industrial Estate, Near Jay Chemical, Odhav, Ahmedabad - 382415, Gujarat, India.",
      },
    },
    {
      "@type": "Question",
      name: "What bottle packaging machinery does Shree Ganesh Engimach manufacture?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We manufacture Automatic Liquid Filling Machines, Volumetric Piston Fillers, Rotary ROPP Capping Machines, Screw & Inline Cappers, Induction Cap Sealers, Rotary Bottle Washing Machines, Wrap-Around & Front-Back Labelers, and CNC spare parts.",
      },
    },
    {
      "@type": "Question",
      name: "Do you supply spare parts like ROPP capping heads and star wheels separately?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We machine and supply ROPP capping heads, magnetic & screw capping heads, nylon/SS 304 star wheels, worm screws, sealing jaws and volumetric syringes.",
      },
    },
  ],
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/#webpage`,
  url: BASE_URL,
  name: "Shree Ganesh Engimach - Bottle Packaging Machines Manufacturer",
  description:
    "Manufacturer and supplier of bottle filling, capping, washing, sealing and labeling machines in Odhav, Ahmedabad, Gujarat, India.",
  isPartOf: { "@id": `${BASE_URL}/#website` },
  about: { "@id": `${BASE_URL}/#organization` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <TurnkeyLineFlow />
      <ProductsSection />
      <WhyChooseUs />
      <ApplicationsSection />
      <SparesSpotlight />
      <TrustAndFaqSection />
      <InquiryCTA />
    </>
  );
}
