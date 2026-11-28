import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RayHMS — Cloud & On-Premise Indian HMS / HMIS | Raylancer Services OPC Private Limited",
  description:
    "RayHMS (rayhms.com) — 30+ module Indian Hospital Management System with ABDM/ABHA, GST-ready billing, FEFO pharmacy, OPD TV queue, custom branded hospital website & WhatsApp automation by Raylancer Services OPC Private Limited (raylancer.com).",
  icons: {
    icon: "/assets/rayhms-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
