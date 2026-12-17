import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiTool } from "react-icons/fi";
import { getPublicProducts } from "@/lib/data";

const FEATURED_SPARE_IDS = [
  "im-2855598387955",
  "im-2855598397812",
  "im-2855711244591",
  "im-2855598349873",
];

export default async function SparesSpotlight() {
  const allProducts = await getPublicProducts();
  const spares = FEATURED_SPARE_IDS.map((id) =>
    allProducts.find((p) => p.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="section section--dark" id="spares-spotlight">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow" style={{ color: "#f59e0b" }}>
              In-House CNC Spare Parts
            </p>
            <h2 style={{ color: "#ffffff" }}>
              Precision-machined capping heads &amp; change parts ready to dispatch.
            </h2>
          </div>
          <div className="section-head__side">
            <p style={{ color: "rgba(255, 255, 255, 0.78)" }}>
              Machined on CNC turning &amp; VMC centers at our Odhav, Ahmedabad workshop. Compatible with Shree Ganesh Engimach lines and standard rotary bottling machinery.
            </p>
            <Link className="btn btn--primary" href="/products#spare-parts">
              <FiTool size={16} />
              Browse All CNC Spare Parts
              <FiArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="sge-spares-grid">
          {spares.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="sge-spare-card"
            >
              <div className="sge-spare-card__img">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 280px"
                  style={{ objectFit: "contain", padding: "14px" }}
                />
              </div>
              <div className="sge-spare-card__body">
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#f59e0b",
                  }}
                >
                  {item.badge}
                </span>
                <h3
                  style={{
                    fontSize: "1.02rem",
                    color: "#ffffff",
                    margin: "6px 0 8px",
                  }}
                >
                  {item.name}
                </h3>
                {item.price && (
                  <p
                    style={{
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      color: "#ffd66b",
                      margin: "0 0 8px",
                    }}
                  >
                    {item.price}
                  </p>
                )}
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255, 255, 255, 0.72)",
                    margin: "0 0 12px",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {item.description}
                </p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: "#ffffff",
                  }}
                >
                  View specs <FiArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
