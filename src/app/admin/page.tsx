"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface Inquiry {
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

interface ContactSettings {
  salesEmail: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  companyName: string;
  companyUrl: string;
}

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<"inquiries" | "contact">("inquiries");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const [settings, setSettings] = useState<ContactSettings>({
    salesEmail: "sales@rayhms.com",
    whatsappNumber: "918318270300",
    whatsappDisplay: "+91 83182 70300",
    companyName: "Raylancer Services OPC Private Limited",
    companyUrl: "https://raylancer.com",
  });
  const [saveMsg, setSaveMsg] = useState("");

  const loadData = async () => {
    const [inqRes, setRes] = await Promise.all([
      fetch("/api/inquiries"),
      fetch("/api/settings"),
    ]);
    if (inqRes.ok) {
      const d = await inqRes.json();
      setInquiries(d.inquiries || []);
    }
    if (setRes.ok) {
      const s = await setRes.json();
      if (s.settings) setSettings(s.settings);
    }
  };

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setAuthChecked(true);
        if (d.authenticated) loadData();
      })
      .catch(() => setAuthChecked(true));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
      loadData();
    } else {
      setAuthError("Invalid admin password.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const updateInquiry = async (id: string, patch: Partial<Inquiry>) => {
    const res = await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    }
  };

  const deleteInquiry = async (id: string) => {
    const res = await fetch(`/api/inquiries?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMsg("");
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setSaveMsg("Contact & Email settings saved and live on website.");
    }
  };

  const exportCsv = () => {
    const header = ["ID", "Hospital", "Contact", "Phone", "Email", "Plan", "Status", "Notes", "CreatedAt"];
    const rows = inquiries.map((i) => [
      i.id, i.hospitalName, i.contactName, i.phone, i.email, i.plan, i.status, i.notes, i.createdAt,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `rayhms-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const filtered = inquiries.filter((i) => {
    const matchStatus = statusFilter === "ALL" || i.status === statusFilter;
    const q = search.toLowerCase();
    const matchQ =
      !q ||
      i.hospitalName.toLowerCase().includes(q) ||
      i.contactName.toLowerCase().includes(q) ||
      i.phone.includes(q) ||
      i.email.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  if (!authChecked) {
    return <div style={{ padding: 48, textAlign: "center" }}>Loading...</div>;
  }

  if (!authenticated) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#081B33", padding: 20 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 32, width: "100%", maxWidth: 400, boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}>
          <img src="/assets/rayhms-logo.png" alt="RayHMS" style={{ height: 42, marginBottom: 16 }} />
          <h2 style={{ margin: "0 0 6px", color: "#081B33" }}>RayHMS Admin Control</h2>
          <p style={{ margin: "0 0 20px", fontSize: 13.5, color: "#64748B" }}>
            Sign in to manage demo inquiries &amp; contact settings.
          </p>
          {authError && (
            <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "10px 12px", borderRadius: 8, marginBottom: 14, fontSize: 13 }}>
              {authError}
            </div>
          )}
          <form onSubmit={handleLogin}>
            <div className="rh-field">
              <label>Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
              />
            </div>
            <button type="submit" className="rh-btn rh-btn-primary" style={{ width: "100%" }}>
              Sign In to Admin Panel
            </button>
          </form>
          <div style={{ marginTop: 16, textAlign: "center", fontSize: 13 }}>
            <Link href="/" style={{ color: "#0E7C7B", fontWeight: 600, textDecoration: "none" }}>
              &larr; Back to RayHMS.com
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC" }}>
      <header style={{ background: "#081B33", color: "#fff", padding: "14px 0" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src="/assets/rayhms-logo.png" alt="RayHMS" style={{ height: 36, background: "#fff", padding: "4px 10px", borderRadius: 8 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Inquiries &amp; Contact Control</div>
              <div style={{ fontSize: 12, color: "#94A3B8" }}>{settings.companyName}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Link href="/" className="rh-btn rh-btn-outline" style={{ padding: "8px 14px", fontSize: 13 }}>
              View Website
            </Link>
            <button type="button" onClick={handleLogout} className="rh-btn" style={{ background: "#EF4444", color: "#fff", padding: "8px 14px", fontSize: 13 }}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ padding: "32px 20px" }}>
        {/* Summary KPIs */}
        <div className="rh-strip-grid" style={{ marginBottom: 28 }}>
          <div className="rh-card"><div className="rh-strip-num">{inquiries.length}</div><div className="rh-strip-lbl">Total Inquiries</div></div>
          <div className="rh-card"><div className="rh-strip-num">{inquiries.filter((i) => i.status === "New").length}</div><div className="rh-strip-lbl">New Requests</div></div>
          <div className="rh-card"><div className="rh-strip-num">{inquiries.filter((i) => i.status === "Scheduled").length}</div><div className="rh-strip-lbl">Demos Scheduled</div></div>
          <div className="rh-card"><div className="rh-strip-num">{inquiries.filter((i) => i.status === "Contacted").length}</div><div className="rh-strip-lbl">Contacted</div></div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
          <button
            type="button"
            className={`rh-tab-btn ${tab === "inquiries" ? "active" : ""}`}
            onClick={() => setTab("inquiries")}
          >
            Inquiries &amp; Demo Bookings ({inquiries.length})
          </button>
          <button
            type="button"
            className={`rh-tab-btn ${tab === "contact" ? "active" : ""}`}
            onClick={() => setTab("contact")}
          >
            Contact &amp; Email Control
          </button>
        </div>

        {tab === "inquiries" && (
          <div className="rh-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", flex: 1 }}>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search hospital, name, phone, email..."
                  style={{ padding: "8px 12px", border: "1px solid #CBD5E1", borderRadius: 8, minWidth: 240 }}
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ padding: "8px 12px", border: "1px solid #CBD5E1", borderRadius: 8 }}
                >
                  <option value="ALL">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <button type="button" onClick={exportCsv} className="rh-btn rh-btn-primary" style={{ padding: "8px 16px", fontSize: 13 }}>
                Export CSV
              </button>
            </div>

            {filtered.length === 0 ? (
              <div style={{ padding: 32, textAlign: "center", color: "#64748B" }}>
                No inquiries recorded yet. Submissions from the booking form on the website will appear here.
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                  <thead>
                    <tr style={{ background: "#F1F5F9", textAlign: "left" }}>
                      <th style={{ padding: 10 }}>Date</th>
                      <th style={{ padding: 10 }}>Hospital / Contact</th>
                      <th style={{ padding: 10 }}>Phone / Email</th>
                      <th style={{ padding: 10 }}>Plan</th>
                      <th style={{ padding: 10 }}>Status</th>
                      <th style={{ padding: 10 }}>Notes</th>
                      <th style={{ padding: 10 }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((inq) => (
                      <tr key={inq.id} style={{ borderBottom: "1px solid #E2E8F0" }}>
                        <td style={{ padding: 10, whiteSpace: "nowrap" }}>{new Date(inq.createdAt).toLocaleString()}</td>
                        <td style={{ padding: 10 }}>
                          <strong>{inq.hospitalName}</strong>
                          <div style={{ color: "#475569", fontSize: 12.5 }}>{inq.contactName}</div>
                        </td>
                        <td style={{ padding: 10 }}>
                          <div><a href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer">{inq.phone}</a></div>
                          <div style={{ fontSize: 12 }}><a href={`mailto:${inq.email}`}>{inq.email}</a></div>
                        </td>
                        <td style={{ padding: 10 }}>{inq.plan}</td>
                        <td style={{ padding: 10 }}>
                          <select
                            value={inq.status}
                            onChange={(e) => updateInquiry(inq.id, { status: e.target.value as Inquiry["status"] })}
                            style={{ padding: "5px 8px", borderRadius: 6, border: "1px solid #CBD5E1" }}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Scheduled">Scheduled</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td style={{ padding: 10 }}>
                          <input
                            type="text"
                            defaultValue={inq.notes}
                            onBlur={(e) => updateInquiry(inq.id, { notes: e.target.value })}
                            placeholder="Add follow-up note..."
                            style={{ padding: "5px 8px", borderRadius: 6, border: "1px solid #CBD5E1", width: 170 }}
                          />
                        </td>
                        <td style={{ padding: 10 }}>
                          <button
                            type="button"
                            onClick={() => deleteInquiry(inq.id)}
                            style={{ background: "#FEE2E2", color: "#991B1B", border: 0, padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "contact" && (
          <div className="rh-form-box" style={{ maxWidth: 680 }}>
            <h3 style={{ color: "#081B33", marginBottom: 6 }}>Contact, Email &amp; WhatsApp Control</h3>
            <p style={{ fontSize: 13.5, color: "#64748B", marginBottom: 18 }}>
              Changes saved here immediately update the live website&apos;s inquiry routing, WhatsApp chatbox, and footer.
            </p>
            {saveMsg && (
              <div style={{ background: "#CCFBF1", color: "#0F766E", padding: "10px 12px", borderRadius: 8, marginBottom: 14, fontSize: 13 }}>
                {saveMsg}
              </div>
            )}
            <form onSubmit={saveSettings}>
              <div className="rh-field">
                <label>Sales &amp; Inquiry Destination Email</label>
                <input
                  type="email"
                  value={settings.salesEmail}
                  onChange={(e) => setSettings({ ...settings, salesEmail: e.target.value })}
                  required
                />
              </div>
              <div className="rh-form-row">
                <div className="rh-field">
                  <label>WhatsApp Number (Digits with Country Code)</label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    required
                  />
                </div>
                <div className="rh-field">
                  <label>WhatsApp Display Number</label>
                  <input
                    type="text"
                    value={settings.whatsappDisplay}
                    onChange={(e) => setSettings({ ...settings, whatsappDisplay: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="rh-form-row">
                <div className="rh-field">
                  <label>Company Name</label>
                  <input
                    type="text"
                    value={settings.companyName}
                    onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                    required
                  />
                </div>
                <div className="rh-field">
                  <label>Company Website URL</label>
                  <input
                    type="url"
                    value={settings.companyUrl}
                    onChange={(e) => setSettings({ ...settings, companyUrl: e.target.value })}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="rh-btn rh-btn-primary">
                Save Contact Settings
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
