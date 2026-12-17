import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";

function escapeCsv(val: unknown): string {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      success: true,
      dbConnected: false,
      inquiries: [],
    });
  }

  try {
    const conn = await connectDB();
    if (!conn) throw new Error("Database connection unavailable");

    const url = new URL(req.url);
    const status = url.searchParams.get("status") || "all";
    const search = (url.searchParams.get("q") || "").trim();
    const format = url.searchParams.get("format") || "json";

    const filter: Record<string, unknown> = {};
    if (status && status !== "all") {
      filter.status = status;
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { product: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }

    const docs = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();

    if (format === "csv") {
      const headers = [
        "Date",
        "Name",
        "Phone",
        "Email",
        "Company",
        "Product",
        "Source",
        "Status",
        "Message",
        "Notes",
      ];
      const rows = docs.map((d) => [
        escapeCsv(new Date(d.createdAt).toISOString()),
        escapeCsv(d.name),
        escapeCsv(d.phone),
        escapeCsv(d.email),
        escapeCsv(d.company),
        escapeCsv(d.product),
        escapeCsv(d.source),
        escapeCsv(d.status),
        escapeCsv(d.message),
        escapeCsv(d.notes),
      ]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="sge-inquiries.csv"',
        },
      });
    }

    return NextResponse.json({
      success: true,
      dbConnected: true,
      inquiries: docs.map((d) => ({
        _id: String(d._id),
        name: d.name,
        phone: d.phone,
        email: d.email,
        company: d.company,
        product: d.product,
        message: d.message,
        source: d.source,
        status: d.status,
        notes: d.notes || "",
        createdAt: d.createdAt,
      })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load inquiries";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
