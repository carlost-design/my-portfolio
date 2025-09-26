import { NextResponse } from "next/server";
import { Resend } from "resend";
import ContactEmail from "@/emails/contact-email";
import { hero } from "@/lib/data/profile";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Resend API key is not configured. Add RESEND_API_KEY to your .env.local file."
        },
        { status: 500 }
      );
    }

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: hero.email,
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      react: ContactEmail({ name, email, subject, message })
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending contact email", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong while sending your message. Please try again shortly."
      },
      { status: 500 }
    );
  }
}
