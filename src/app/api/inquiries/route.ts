import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  getContactSettings,
  getInquiries,
  Inquiry,
  isAdminAuthenticated,
  saveInquiries,
} from "@/lib/store";

async function sendInquiryEmail(inquiry: Inquiry, toEmail: string): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    return false;
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"RayHMS Website" <${user}>`,
    to: toEmail,
    replyTo: inquiry.email,
    subject: `New RayHMS Demo Inquiry — ${inquiry.hospitalName}`,
    text: [
      `Hospital / Clinic: ${inquiry.hospitalName}`,
      `Contact Name: ${inquiry.contactName}`,
      `Mobile / WhatsApp: ${inquiry.phone}`,
      `Email: ${inquiry.email}`,
      `Plan Interest: ${inquiry.plan}`,
      `Message: ${inquiry.message || "-"}`,
      `Submitted At: ${inquiry.createdAt}`,
    ].join("\n"),
  });
  return true;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ inquiries: getInquiries() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const hospitalName = String(body.hospitalName || "").trim();
    const contactName = String(body.contactName || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const plan = String(body.plan || "Hospital Pro SaaS").trim();
    const message = String(body.message || "").trim();

    if (!hospitalName || !contactName || !phone || !email) {
      return NextResponse.json({ error: "All required fields must be filled." }, { status: 400 });
    }

    const settings = getContactSettings();
    const inquiry: Inquiry = {
      id: `INQ-${Date.now()}`,
      hospitalName,
      contactName,
      phone,
      email,
      plan,
      message,
      status: "New",
      notes: "",
      emailSent: false,
      createdAt: new Date().toISOString(),
    };

    try {
      inquiry.emailSent = await sendInquiryEmail(inquiry, settings.salesEmail);
    } catch {
      inquiry.emailSent = false;
    }

    const all = getInquiries();
    all.unshift(inquiry);
    saveInquiries(all);

    return NextResponse.json({ ok: true, inquiry, targetEmail: settings.salesEmail }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const id = String(body.id || "");
  const all = getInquiries();
  const idx = all.findIndex((i) => i.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (body.status) all[idx].status = body.status;
  if (typeof body.notes === "string") all[idx].notes = body.notes;
  saveInquiries(all);
  return NextResponse.json({ ok: true, inquiry: all[idx] });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get("id") || "";
  const all = getInquiries().filter((i) => i.id !== id);
  saveInquiries(all);
  return NextResponse.json({ ok: true });
}
