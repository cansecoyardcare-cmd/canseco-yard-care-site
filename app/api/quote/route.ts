export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { Resend } from "resend";

export function GET() {
  // Quick test to verify the route is working
  return NextResponse.json({ ok: true, route: "/api/quote working" });
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const name = String(data?.name ?? "").trim();
    const phone = String(data?.phone ?? "").trim();
    const email = String(data?.email ?? "").trim();
    const address = String(data?.address ?? "").trim();
    const service = String(data?.service ?? "").trim();
    const message = String(data?.message ?? "").trim();

    if (!name || !phone || !address || !service || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill out all required fields." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        { ok: false, error: "Server missing RESEND_API_KEY (.env.local)." },
        { status: 500 }
      );
    }

    const submittedAt = new Date().toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
    });

    const resend = new Resend(resendKey);

    // 1) EMAIL YOU
    await resend.emails.send({
      from: "Canseco Yard Care <onboarding@resend.dev>", // temp sender (works now)
      to: ["cansecoyardcare@gmail.com"],
      subject: `New Quote Request — ${service} (${name}) — ${address}`,
      text:
        `New Quote Request — Canseco Yard Care LLC\n\n` +
        `SERVICE: ${service}\n\n` +
        `CUSTOMER\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n\n` +
        `PROPERTY\n` +
        `Address/City: ${address}\n\n` +
        `DETAILS\n${message}\n\n` +
        `Submitted: ${submittedAt}\n` +
        `Source: Website Quote Form\n`,
    });

    // 2) CONFIRMATION EMAIL TO CUSTOMER (if they provided email)
    if (email) {
      await resend.emails.send({
        from: "Canseco Yard Care <onboarding@resend.dev>", // temp sender
        to: [email],
        subject: `We received your quote request — Canseco Yard Care LLC`,
        text:
          `Hi ${name},\n\n` +
          `Thanks for reaching out to Canseco Yard Care LLC — we received your quote request.\n\n` +
          `What’s next:\n` +
          `• We’ll review your details and reach out within 1 business day.\n` +
          `• If a walkthrough is needed, we’ll coordinate a time that works for you.\n\n` +
          `Your request summary:\n` +
          `Service: ${service}\n` +
          `Address/City: ${address}\n` +
          `Phone: ${phone}\n\n` +
          `If you have photos of the area, reply to this email and attach them.\n\n` +
          `Thanks,\n` +
          `Canseco Yard Care LLC\n` +
          `(503) 953-4276\n` +
          `cansecoyardcare@gmail.com\n`,
      });
    }

    await fetch("https://script.google.com/macros/s/AKfycbyGfBLBbGbVUtrbRe_bX69w-GE6kWlGpV_ZZ1wTZz5WoDU9qiYk81zfnSDb_QPTcLsx/exec", {
        method: "POST",
        body: JSON.stringify({
          name,
          phone,
          email,
          address,
          service,
          message,
        }),
      });

    
    // (3) Google Sheets comes next — we’ll add after emails are working
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}