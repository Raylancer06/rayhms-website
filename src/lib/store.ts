import fs from "fs";
import path from "path";
import crypto from "crypto";
import { cookies } from "next/headers";

export interface Inquiry {
  id: string;
  hospitalName: string;
  contactName: string;
  phone: string;
  email: string;
  plan: string;
  message: string;
  status: "New" | "Contacted" | "Scheduled" | "Closed";
  notes: string;
  emailSent: boolean;
  createdAt: string;
}

export interface ContactSettings {
  salesEmail: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  companyName: string;
  companyUrl: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
const SETTINGS_FILE = path.join(DATA_DIR, "contact-settings.json");

const DEFAULT_SETTINGS: ContactSettings = {
  salesEmail: "sales@rayhms.com",
  whatsappNumber: "918318270300",
  whatsappDisplay: "+91 83182 70300",
  companyName: "Raylancer Services OPC Private Limited",
  companyUrl: "https://raylancer.com",
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getInquiries(): Inquiry[] {
  ensureDataDir();
  if (!fs.existsSync(INQUIRIES_FILE)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(INQUIRIES_FILE, "utf8")) as Inquiry[];
  } catch {
    return [];
  }
}

export function saveInquiries(items: Inquiry[]): void {
  ensureDataDir();
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(items, null, 2), "utf8");
}

export function getContactSettings(): ContactSettings {
  ensureDataDir();
  if (!fs.existsSync(SETTINGS_FILE)) {
    return DEFAULT_SETTINGS;
  }
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8")) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveContactSettings(settings: ContactSettings): void {
  ensureDataDir();
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf8");
}

const COOKIE_NAME = "rayhms_admin_session";

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "RayHMS_Default_Secret_2026";
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "RayAdmin@2026";
}

export function createSessionToken(): string {
  const payload = `admin:${Date.now()}`;
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  const expected = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export { COOKIE_NAME };
