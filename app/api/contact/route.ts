import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, company, email, phone, product, message } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const safeProduct = product || "Bottle Packaging Machinery (General Inquiry)";
    const safeEmail = email || "Not provided";
    const safeCompany = company || "Not mentioned";
    const safeMessage =
      message || "Quick Enquiry callback & direct factory quotation request.";

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "shreeganeshengimach@gmail.com",
      ...(email ? { replyTo: email } : {}),
      subject: `New Inquiry: ${safeProduct} from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;">
          <h2 style="color: #0E223D; border-bottom: 2px solid #C81E2B; padding-bottom: 10px;">New Website Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone / WhatsApp:</strong> ${phone}</p>
          <p><strong>Company:</strong> ${safeCompany}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Product Interest:</strong> ${safeProduct}</p>
          <div style="background: #f8fafc; padding: 15px; border-radius: 6px; margin-top: 15px; border: 1px solid #e2e8f0;">
            <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
            <p style="margin: 0;">${safeMessage}</p>
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 20px;">Sent from shreeganeshengimach.com</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error: unknown) {
    console.error("Email Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
