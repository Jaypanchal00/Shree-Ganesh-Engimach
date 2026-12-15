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
  };
}
