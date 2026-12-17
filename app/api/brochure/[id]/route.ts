import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getPublicProductById } from "@/lib/data";
import { COMPANY_INFO } from "@/lib/site";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";

function toWinAnsi(input: string): string {
  return String(input || "")
    .replace(/₹/g, "Rs. ")
    .replace(/±/g, "+/- ")
    .replace(/[–—]/g, "-")
    .replace(/·/g, "|")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = toWinAnsi(text);
  const words = clean.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function GET(
  _req: Request,
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  const product = await getPublicProductById(id);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  if (isDatabaseConfigured()) {
    connectDB()
      .then((conn) => {
        if (conn) {
          return AnalyticsEvent.create({
            eventType: "brochure_download",
            productId: product.id,
            productName: product.name,
            category: product.category,
          });
        }
      })
      .catch(() => {});
  }

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]); // A4
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdf.embedFont(StandardFonts.Helvetica);

  const navy = rgb(14 / 255, 34 / 255, 61 / 255);
  const crimson = rgb(200 / 255, 30 / 255, 43 / 255);
  const slate = rgb(71 / 255, 85 / 255, 105 / 255);
  const borderCol = rgb(221 / 255, 227 / 255, 236 / 255);
  const surface = rgb(245 / 255, 247 / 255, 250 / 255);

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: 742,
    width: 595.28,
    height: 100,
    color: navy,
  });
  page.drawRectangle({
    x: 0,
    y: 738,
    width: 595.28,
    height: 4,
    color: crimson,
  });

  page.drawText(toWinAnsi(COMPANY_INFO.name.toUpperCase()), {
    x: 40,
    y: 800,
    size: 20,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page.drawText(
    toWinAnsi(
      `Proprietor: ${COMPANY_INFO.proprietor}  |  GSTIN: ${COMPANY_INFO.gstin}`
    ),
    {
      x: 40,
      y: 780,
      size: 9.5,
      font: fontReg,
      color: rgb(0.96, 0.72, 0.2),
    }
  );
  page.drawText(toWinAnsi(COMPANY_INFO.address), {
    x: 40,
    y: 762,
    size: 8.5,
    font: fontReg,
    color: rgb(0.86, 0.9, 0.96),
  });

  let y = 708;

  // Category & Title
  page.drawText(
    toWinAnsi(`TECHNICAL SPECIFICATION SHEET  |  ${product.category.toUpperCase()}`),
    { x: 40, y, size: 9, font: fontBold, color: crimson }
  );
  y -= 24;

  const titleLines = wrapText(product.name, 46);
  for (const tl of titleLines) {
    page.drawText(tl, { x: 40, y, size: 18, font: fontBold, color: navy });
    y -= 22;
  }

  if (product.price) {
    y -= 4;
    page.drawRectangle({
      x: 40,
      y: y - 8,
      width: 220,
      height: 24,
      color: surface,
      borderColor: crimson,
      borderWidth: 1,
    });
    page.drawText(toWinAnsi(`Approx. Price: ${product.price}`), {
      x: 50,
      y: y,
      size: 10.5,
      font: fontBold,
      color: crimson,
    });
    y -= 24;
  }

  y -= 6;
  const descLines = wrapText(product.longDescription || product.description, 88);
  for (const dl of descLines.slice(0, 6)) {
    page.drawText(dl, { x: 40, y, size: 10, font: fontReg, color: slate });
    y -= 14;
  }

  // Specs Table
  y -= 14;
  page.drawText("TECHNICAL SPECIFICATIONS", {
    x: 40,
    y,
    size: 11,
    font: fontBold,
    color: navy,
  });
  y -= 10;

  const entries = Object.entries(product.specs || {});
  for (let i = 0; i < entries.length && y > 150; i++) {
    const [k, v] = entries[i];
    y -= 22;
    page.drawRectangle({
      x: 40,
      y: y - 5,
      width: 515,
      height: 22,
      color: i % 2 === 0 ? surface : rgb(1, 1, 1),
      borderColor: borderCol,
      borderWidth: 0.5,
    });
    page.drawText(toWinAnsi(k).slice(0, 34), {
      x: 50,
      y: y + 2,
      size: 9.5,
      font: fontBold,
      color: slate,
    });
    page.drawText(toWinAnsi(String(v)).slice(0, 52), {
      x: 245,
      y: y + 2,
      size: 9.5,
      font: fontBold,
      color: navy,
    });
  }

  // Features
  if (product.features && product.features.length > 0 && y > 170) {
    y -= 28;
    page.drawText("KEY HIGHLIGHTS", {
      x: 40,
      y,
      size: 11,
      font: fontBold,
      color: navy,
    });
    y -= 16;
    for (const feat of product.features.slice(0, 6)) {
      if (y < 110) break;
      const fLines = wrapText(`- ${feat}`, 88);
      for (const fl of fLines) {
        page.drawText(fl, { x: 44, y, size: 9.5, font: fontReg, color: slate });
        y -= 13;
      }
    }
  }

  // Industries
  if (product.industries && product.industries.length > 0 && y > 120) {
    y -= 16;
    page.drawText(
      toWinAnsi(`Applications: ${product.industries.join(", ")}`).slice(0, 92),
      { x: 40, y, size: 9.5, font: fontBold, color: navy }
    );
  }

  // Footer Bar
  page.drawRectangle({
    x: 0,
    y: 0,
    width: 595.28,
    height: 62,
    color: navy,
  });
  page.drawText(
    toWinAnsi(
      `Direct Factory Inquiry: ${COMPANY_INFO.phone}  |  Email: ${COMPANY_INFO.email}`
    ),
    { x: 40, y: 36, size: 10, font: fontBold, color: rgb(1, 1, 1) }
  );
  page.drawText(
    toWinAnsi(
      `WhatsApp: https://wa.me/${COMPANY_INFO.phoneRaw}  |  ${COMPANY_INFO.hours}`
    ),
    { x: 40, y: 18, size: 9, font: fontReg, color: rgb(0.86, 0.9, 0.96) }
  );

  const pdfBytes = await pdf.save();
  const safeName = product.id.replace(/[^a-z0-9-_]/gi, "_");

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="SGE-${safeName}-SpecSheet.pdf"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
