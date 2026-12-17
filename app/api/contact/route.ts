import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { Inquiry, type InquirySource } from "@/models/Inquiry";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";

async function sendTelegramAlert(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    });
  } catch (err) {
    console.error("Telegram alert failed:", err);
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

    let savedId: string | null = null;
    if (isDatabaseConfigured()) {
      try {
        const conn = await connectDB();
        if (conn) {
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
          savedId = String(doc._id);
          await AnalyticsEvent.create({
            eventType: "inquiry_submit",
            productName: safeProduct,
            category: source,
          });
        }
      } catch (dbErr) {
        console.error("MongoDB inquiry save warning:", dbErr);
      }
    }

    let emailSent = false;
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: "shreeganeshengimach@gmail.com",
          ...(email ? { replyTo: email } : {}),
          subject: `New Inquiry (${source}): ${safeProduct} from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;">
              <h2 style="color: #0E223D; border-bottom: 2px solid #C81E2B; padding-bottom: 10px;">New Website Inquiry</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Phone / WhatsApp:</strong> ${phone}</p>
              <p><strong>Company:</strong> ${safeCompany}</p>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Product Interest:</strong> ${safeProduct}</p>
              <p><strong>Source:</strong> ${source}</p>
              <div style="background: #f8fafc; padding: 15px; border-radius: 6px; margin-top: 15px; border: 1px solid #e2e8f0;">
                <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
                <p style="margin: 0;">${safeMessage}</p>
              </div>
              <p style="font-size: 12px; color: #64748b; margin-top: 20px;">Sent from Shree Ganesh Engimach Website</p>
            </div>
          `,
        });
        emailSent = true;
      } catch (mailErr) {
        console.error("Email send error:", mailErr);
      }
    }

    await sendTelegramAlert(
      `<b>New Website Lead (${source})</b>\nName: ${name}\nPhone: ${phone}\nProduct: ${safeProduct}\nEmail: ${safeEmail}`
    );

    if (!savedId && !emailSent) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Neither email nor database delivery succeeded. Please contact via WhatsApp.",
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
