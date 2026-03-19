import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    await resend.emails.send({
      from: "Zentryx Nexus <info@zentryxnexus.com>",
      to: ["info@zentryxnexus.com"],
      subject: "New LedgerMind waitlist signup",
      html: `
        <h2>LedgerMind Waitlist Signup</h2>
        <p><strong>Email:</strong> ${email}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to join waitlist." },
      { status: 500 }
    );
  }
}