import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { Inquiry, type InquirySource } from "@/models/Inquiry";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";

export const dynamic = "force-dynamic";
export const maxDuration = 10;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendTelegramAlert(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return false;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(3500),
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("Telegram alert failed:", err);
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const email = String(body?.email || "").trim();
    const company = String(body?.company || "").trim();
    const product = String(body?.product || "").trim();
    const message = String(body?.message || "").trim();
    const rawSource = String(body?.source || "contact-page");
    const source: InquirySource =
      rawSource === "quick-enquiry" || rawSource === "product-page"
        ? rawSource
        : "contact-page";

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const safeProduct = product || "Bottle Packaging Machinery (General Inquiry)";
    const safeEmail = email || "Not provided";
    const safeCompany = company || "Not mentioned";
    const safeMessage =
      message || "Quick Enquiry callback & direct factory quotation request.";

    const dbConfigured = isDatabaseConfigured();
    const emailConfigured = Boolean(
      process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim()
    );

    const saveToDbTask = async (): Promise<{ savedId: string | null; dbError: string }> => {
      if (!dbConfigured) {
        return { savedId: null, dbError: "MONGODB_URI not configured" };
      }
      try {
        const conn = await connectDB();
        if (!conn) {
          return { savedId: null, dbError: "MongoDB connection returned null" };
        }
        const doc = await Inquiry.create({
          name,
          phone,
          email,
          company,
          product: safeProduct,
          message: safeMessage,
          source,
          status: "New",
        });
        await AnalyticsEvent.create({
          eventType: "inquiry_submit",
          productName: safeProduct,
          category: source,
        }).catch(() => {});
        return { savedId: String(doc._id), dbError: "" };
      } catch (dbErr) {
        const msg = dbErr instanceof Error ? dbErr.message : "Database error";
        console.error("MongoDB inquiry save warning:", msg);
        return { savedId: null, dbError: msg };
      }
    };

    const sendEmailTask = async (): Promise<{ emailSent: boolean; mailError: string }> => {
      if (!emailConfigured) {
        return { emailSent: false, mailError: "EMAIL_USER / EMAIL_PASS not configured" };
      }
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          connectionTimeout: 4500,
          greetingTimeout: 4500,
          socketTimeout: 5500,
          auth: {
            user: process.env.EMAIL_USER!.trim(),
            pass: process.env.EMAIL_PASS!.trim(),
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER!.trim(),
          to: "shreeganeshengimach@gmail.com",
          ...(email ? { replyTo: email } : {}),
          subject: `New Inquiry (${source}): ${safeProduct} from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;">
              <h2 style="color: #0E223D; border-bottom: 2px solid #C81E2B; padding-bottom: 10px;">New Website Inquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
              <p><strong>Company:</strong> ${escapeHtml(safeCompany)}</p>
              <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
              <p><strong>Product Interest:</strong> ${escapeHtml(safeProduct)}</p>
              <p><strong>Source:</strong> ${escapeHtml(source)}</p>
              <div style="background: #f8fafc; padding: 15px; border-radius: 6px; margin-top: 15px; border: 1px solid #e2e8f0;">
                <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
                <p style="margin: 0;">${escapeHtml(safeMessage)}</p>
              </div>
              <p style="font-size: 12px; color: #64748b; margin-top: 20px;">Sent from Shree Ganesh Engimach Website</p>
            </div>
          `,
        });
        return { emailSent: true, mailError: "" };
      } catch (mailErr) {
        const msg = mailErr instanceof Error ? mailErr.message : "Email send error";
        console.error("Email send error:", msg);
        return { emailSent: false, mailError: msg };
      }
    };

    const [dbRes, mailRes] = await Promise.all([
      saveToDbTask(),
      sendEmailTask(),
      sendTelegramAlert(
        `<b>New Website Lead (${escapeHtml(source)})</b>\nName: ${escapeHtml(name)}\nPhone: ${escapeHtml(phone)}\nProduct: ${escapeHtml(safeProduct)}\nEmail: ${escapeHtml(safeEmail)}`
      ),
    ]);

    const { savedId } = dbRes;
    const { emailSent } = mailRes;

    if (!savedId && !emailSent) {
      const missingEnv = !dbConfigured && !emailConfigured;
      return NextResponse.json(
        {
          success: false,
          error: missingEnv
            ? "Inquiry service is not configured on this server (missing MONGODB_URI / EMAIL_USER in Environment Variables). Please contact us via WhatsApp."
            : "Could not save or email your inquiry right now. Please message us on WhatsApp directly.",
          dbConfigured,
          emailConfigured,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: savedId,
      emailSent,
      savedToDb: Boolean(savedId),
      message: "Inquiry received successfully",
    });
  } catch (error: unknown) {
    console.error("Contact API Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
