import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { quoteTemplate } from '../../../emails/quoteTemplate';


export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, company, email, phone, subject, message,to } = body;

    if (!name || !email || !subject) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST, // e.g., smtp.gmail.com
      port: Number(process.env.EMAIL_PORT), // 465 for SSL
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      to:process.env.EMAIL_TO, // dynamic recipient
      subject: `New Quote Request: ${subject}`,
      html: quoteTemplate({ name, company, email, phone, subject, message }),
    });

    await transporter.verify();
    console.log("SMTP server is ready to take messages");

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Mail send failed:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}


