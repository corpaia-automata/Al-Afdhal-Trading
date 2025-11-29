import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// optional: import a custom HTML email template
import { quoteTemplate } from "../../../emails/quoteTemplate";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, message, subject, source } = body;

    // ✅ Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // ✅ Setup transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST, // e.g., smtp.gmail.com
      port: Number(process.env.EMAIL_PORT), // 465 for SSL
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter
      .verify()
      .catch((err) =>
        console.warn("SMTP connection verification failed:", err)
      );

    // ✅ Construct email HTML
        const htmlContent = quoteTemplate
          ? quoteTemplate({
              name,
              company: (body as any).company ?? "",
              email,
              phone,
              subject: subject ?? "",
              message: message ?? "",
            })
          : `
            <div style="font-family: Arial, sans-serif; color: #333;">
              <h2>New Form Submission</h2>
              <p><strong>Page Source:</strong> ${source || "Unknown Page"}</p>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              ${
                message
                  ? `<p><strong>Message:</strong> ${message}</p>`
                  : "<p><em>No message provided.</em></p>"
              }
            </div>
          `;

    // ✅ Send email
    await transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: subject || "New Service Page Form Submission",
      html: htmlContent,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending form email:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to send message." },
      { status: 500 }
    );
  }
}
