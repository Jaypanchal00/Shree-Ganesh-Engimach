import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shree Ganesh Engimach",
    short_name: "SGE Machines",
    description:
      "Manufacturer and supplier of filling machine parts, bottle filling, capping, washing, sealing and labeling machines in Odhav, Ahmedabad.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0E223D",
    orientation: "portrait",
    scope: "/",
    lang: "en-IN",
    categories: ["business", "industrial", "manufacturing"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/main-logo-v2.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/main-logo-v2.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
