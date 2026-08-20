import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import connectToDatabase from '@/utils/mongodb';
import Contact from '@/models/Contact';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(60),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate with Zod
    const validatedData = contactSchema.parse(body);
    const web3FormsSuccess = body.web3FormsSuccess === true;

    // Send email FIRST (priority). Web3Forms is called from the client-side
    // (required on the free plan). If it didn't confirm delivery, fall back
    // to Nodemailer so your inbox is always notified.
    let emailSent = false;
    if (web3FormsSuccess) {
      emailSent = true;
    } else if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 465,
          secure: true,
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
          tls: {
            rejectUnauthorized: false
          }
        });

        const mailOptions = {
          from: `"Portfolio Website" <${process.env.EMAIL_USER}>`,
          to: process.env.CONTACT_EMAIL || 'mohdtauseefansari34@gmail.com',
          replyTo: validatedData.email,
          subject: `New Portfolio Contact from ${escapeHtml(validatedData.name)}`,
          html: `
            <h2>New Contact Request</h2>
            <p><strong>Name:</strong> ${escapeHtml(validatedData.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(validatedData.email)}</p>
            <p><strong>Message:</strong><br>${escapeHtml(validatedData.message).replace(/\n/g, '<br>')}</p>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (emailError) {
        console.error("Failed to send email via Nodemailer fallback:", emailError);
      }
    }

    // Save to MongoDB as a best-effort record. A DB failure must never block
    // or delay the email notification above.
    let dbSaved = false;
    try {
      await connectToDatabase();
      await Contact.create(validatedData);
      dbSaved = true;
    } catch (dbError) {
      console.error("Database connection/save failed:", dbError);
    }

    // Success only if the message was actually delivered or recorded
    if (emailSent || dbSaved) {
      return NextResponse.json({
        success: true,
        message: "Message sent successfully",
        emailSent,
        dbSaved
      }, { status: 200 });
    }

    return NextResponse.json({
      success: false,
      message: "Failed to send message. Please try again later."
    }, { status: 500 });

  } catch (error) {
    console.error("Contact API Error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.issues }, { status: 400 });
    }

    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}
