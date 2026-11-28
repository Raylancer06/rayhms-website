import { NextRequest, NextResponse } from "next/server";
import { getContactSettings, isAdminAuthenticated, saveContactSettings } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ settings: getContactSettings() });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const current = getContactSettings();
  const updated = {
    salesEmail: String(body.salesEmail || current.salesEmail).trim(),
    whatsappNumber: String(body.whatsappNumber || current.whatsappNumber).replace(/[^0-9]/g, ""),
    whatsappDisplay: String(body.whatsappDisplay || current.whatsappDisplay).trim(),
    companyName: String(body.companyName || current.companyName).trim(),
    companyUrl: String(body.companyUrl || current.companyUrl).trim(),
  };
  saveContactSettings(updated);
  return NextResponse.json({ ok: true, settings: updated });
}
