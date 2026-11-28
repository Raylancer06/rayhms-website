"use client";

import React, { useEffect, useState } from "react";

type TourKey = "dashboard" | "gst" | "queue" | "abdm" | "website";
type ModuleTab = "clinical" | "pharma" | "maternity" | "engagement";

export default function HomePage() {
  const [activeTour, setActiveTour] = useState<TourKey>("dashboard");
  const [activeTab, setActiveTab] = useState<ModuleTab>("clinical");
  const [opdAmt, setOpdAmt] = useState<number>(500);
  const [pharmaAmt, setPharmaAmt] = useState<number>(200);
  const [taxMode, setTaxMode] = useState<"intra" | "inter">("intra");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [demoHosp, setDemoHosp] = useState("");
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPlan, setDemoPlan] = useState("Hospital Pro SaaS (₹6,999/mo)");
  const [demoSubmitted, setDemoSubmitted] = useState<{ name: string; hosp: string; emailSent?: boolean } | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [waOpen, setWaOpen] = useState<boolean>(false);
  const [waText, setWaText] = useState<string>("Hi RayHMS team, I would like to book a live demo.");

  const [waNumber, setWaNumber] = useState<string>("918318270300");
  const [waDisplay, setWaDisplay] = useState<string>("+91 83182 70300");
  const [salesEmail, setSalesEmail] = useState<string>("sales@rayhms.com");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setWaNumber(d.settings.whatsappNumber || "918318270300");
          setWaDisplay(d.settings.whatsappDisplay || "+91 83182 70300");
          setSalesEmail(d.settings.salesEmail || "sales@rayhms.com");
        }
      })
      .catch(() => {});
  }, []);

  const openWhatsApp = (msg: string) => {
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const reveals = document.querySelectorAll(".rh-reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => obs.observe(el));
      return () => obs.disconnect();
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }, []);

  const safeOpd = Math.max(0, opdAmt || 0);
  const safePharma = Math.max(0, pharmaAmt || 0);
  const gstTax = safePharma * 0.12;
  const grandTotal = safeOpd + safePharma + gstTax;
  const halfTax = (gstTax / 2).toFixed(2);

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hospitalName: demoHosp,
          contactName: demoName,
          phone: demoPhone,
          email: demoEmail,
          plan: demoPlan,
        }),
      });
      const data = await res.json();
      setDemoSubmitted({ name: demoName, hosp: demoHosp, emailSent: Boolean(data?.inquiry?.emailSent) });
      setDemoHosp("");
      setDemoName("");
      setDemoPhone("");
      setDemoEmail("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="rh-topbar">
        <div className="container rh-topbar-inner">
          <span>
            <strong>RayHMS</strong> by{" "}
            <strong>Raylancer Services OPC Private Limited</strong> (
            <a href="https://raylancer.com" target="_blank" rel="noopener noreferrer">
              raylancer.com
            </a>
            )
          </span>
          <span>
            ABDM &amp; GST Ready &bull; Cloud SaaS &amp; Dedicated Deployment &bull;{" "}
            <a href="mailto:sales@rayhms.com">sales@rayhms.com</a>
          </span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="rh-header">
        <div className="container rh-nav-wrap">
          <a href="#top" className="rh-logo">
            <img src="/assets/rayhms-logo.png" alt="RayHMS - Hospital Management System" />
          </a>
          <ul className="rh-nav">
            <li><a href="#product-tour">Interactive Tour</a></li>
            <li><a href="#modules">30+ Modules</a></li>
            <li><a href="#compliance">ABDM &amp; GST</a></li>
            <li><a href="#pricing">Plans &amp; Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
          <a href="#demo" className="rh-btn rh-btn-primary">
            Book Live Demo
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="rh-hero" id="top">
        <div className="container rh-hero-grid">
          <div>
            <span className="rh-pill">30+ Modules in One System &bull; Built for Indian Hospitals</span>
            <h1>India&apos;s Unified Hospital ERP — Clinical, Pharmacy, ABDM &amp; GST.</h1>
            <p className="lead">
              <strong>RayHMS</strong> connects OPD, IPD &amp; Wards, FEFO Pharmacy, Pathology &amp; Radiology,
              Maternity &amp; HMIS Registers, HR/Payroll, WhatsApp Automation, and your{" "}
              <strong>Custom Branded Hospital Website</strong> on a single database &mdash; available as{" "}
              <strong>Cloud SaaS</strong> or <strong>Dedicated Deployment</strong>.
            </p>
            <div className="rh-hero-tags">
              <span>Custom Branded Hospital Website</span>
              <span>ABDM &amp; ABHA Ready</span>
              <span>CGST / SGST / IGST Split</span>
              <span>FEFO Pharmacy</span>
              <span>WhatsApp Automation</span>
            </div>
            <div className="rh-hero-actions">
              <a href="#demo" className="rh-btn rh-btn-primary">Book a Live Demo</a>
              <a href="#product-tour" className="rh-btn rh-btn-outline">Interactive Product Tour</a>
            </div>
          </div>
          <div>
            <img
              src="/assets/hero-3d.jpg"
              alt="RayHMS 3D Hospital Management Platform"
              className="rh-float-img"
            />
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="rh-strip">
        <div className="container rh-strip-grid">
          <div className="rh-reveal"><div className="rh-strip-num">30+</div><div className="rh-strip-lbl">Integrated Hospital Modules</div></div>
          <div className="rh-reveal"><div className="rh-strip-num">50+</div><div className="rh-strip-lbl">Pathology &amp; Lab Panels</div></div>
          <div className="rh-reveal"><div className="rh-strip-num">ABDM</div><div className="rh-strip-lbl">ABHA &amp; Consent Sharing</div></div>
          <div className="rh-reveal"><div className="rh-strip-num">GSTR</div><div className="rh-strip-lbl">Ready Tax &amp; HSN/SAC Exports</div></div>
        </div>
      </section>

      {/* Animated Interactive Product Tour */}
      <section className="rh-section-alt" id="product-tour">
        <div className="container">
          <div className="rh-sec-head rh-reveal">
            <div className="rh-kicker">Interactive Feature Walkthrough</div>
            <h2>Explore How RayHMS Runs Your Hospital</h2>
            <p>Click each workflow to preview the live animated module behavior inside RayHMS.</p>
          </div>

          <div className="rh-tour-wrap rh-reveal">
            <div className="rh-tour-steps">
              {[
                { key: "dashboard" as TourKey, title: "1. Unified Command Dashboard", desc: "Live OPD, IPD, ICU bed occupancy, Pharmacy FEFO alerts, and department revenue analytics." },
                { key: "gst" as TourKey, title: "2. GST-Ready Billing & GSTR Engine", desc: "Automated CGST/SGST/IGST splits, HSN/SAC codes, partial/split payments, and TPA claims." },
                { key: "queue" as TourKey, title: "3. Live OPD Queue & Voice Callout", desc: "Real-time waiting lounge TV board with token calling and en-IN voice announcements." },
                { key: "abdm" as TourKey, title: "4. ABDM / ABHA & WhatsApp Automation", desc: "Consent-based ABHA health record sharing plus automated WhatsApp bills, tokens & lab reports." },
                { key: "website" as TourKey, title: "5. Custom Branded Hospital Website", desc: "Public hospital website with your logo, branches, doctors, health packages & appointment booking — managed in 1 place." },
              ].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className={`rh-tour-step ${activeTour === s.key ? "active" : ""}`}
                  onClick={() => setActiveTour(s.key)}
                >
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </button>
              ))}
            </div>

            <div className="rh-mock-stage">
              {activeTour === "dashboard" && (
                <div className="rh-mock-panel active">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <strong style={{ color: "#5EEAD4" }}>RayHMS Command Center &mdash; Live Overview</strong>
                    <span className="rh-badge-teal">30+ Modules Active</span>
                  </div>
                  <div className="rh-kpi-grid">
                    <div className="rh-kpi-card"><small>Today&apos;s OPD</small><strong>142 Visits</strong></div>
                    <div className="rh-kpi-card"><small>IPD / ICU Occupancy</small><strong>84% (92 Beds)</strong></div>
                    <div className="rh-kpi-card"><small>Daily Collection</small><strong>&#8377;2,48,650</strong></div>
                  </div>
                  <div style={{ fontSize: 12, color: "#94A3B8", marginBottom: 8 }}>
                    Department Revenue Trend (OPD &bull; IPD &bull; Pharmacy &bull; Pathology &bull; Radiology)
                  </div>
                  <div className="rh-bars">
                    <div className="rh-bar" style={{ height: "68%" }} />
                    <div className="rh-bar" style={{ height: "85%", animationDelay: "0.08s" }} />
                    <div className="rh-bar" style={{ height: "54%", animationDelay: "0.16s" }} />
                    <div className="rh-bar" style={{ height: "94%", animationDelay: "0.24s" }} />
                    <div className="rh-bar" style={{ height: "76%", animationDelay: "0.32s" }} />
                    <div className="rh-bar" style={{ height: "89%", animationDelay: "0.4s" }} />
                  </div>
                </div>
              )}

              {activeTour === "gst" && (
                <div className="rh-mock-panel active">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <strong style={{ color: "#5EEAD4" }}>Automated Indian GST Billing Engine</strong>
                    <span className="rh-badge-teal">RAY/OPD/2026-27/00148</span>
                  </div>
                  <div className="rh-preview-row"><div><strong>OPD Consultation (SAC 9993)</strong><small>Healthcare Exempt Service</small></div><span className="rh-badge-teal">&#8377;500.00 (0%)</span></div>
                  <div className="rh-preview-row"><div><strong>1-Click Rx Pharmacy (HSN 3004)</strong><small>Taxable &#8377;200.00 @ 12% GST</small></div><span className="rh-badge-teal">CGST &#8377;12 + SGST &#8377;12</span></div>
                  <div className="rh-preview-row"><div><strong>Split Payment Recorded</strong><small>UPI &#8377;500.00 + Cash &#8377;224.00</small></div><span className="rh-badge-teal">GSTR-1 Ready</span></div>
                </div>
              )}

              {activeTour === "queue" && (
                <div className="rh-mock-panel active">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <strong style={{ color: "#5EEAD4" }}>OPD Waiting Lounge TV Monitor</strong>
                    <span className="rh-badge-teal">Voice Callout Active</span>
                  </div>
                  <div className="rh-token-live">
                    <div>
                      <div style={{ fontSize: 11, color: "#99F6E4", textTransform: "uppercase", fontWeight: 700 }}>Now Calling</div>
                      <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.1 }}>Token #104</div>
                      <div style={{ fontSize: 13, color: "#E2E8F0" }}>Dr. Ananya Rao &bull; General Medicine</div>
                    </div>
                    <span style={{ background: "#EF4444", color: "#fff", padding: "8px 14px", borderRadius: 8, fontWeight: 800 }}>ROOM 3</span>
                  </div>
                  <div className="rh-preview-row"><div><strong>Token #105 &bull; Waiting</strong><small>Cardiology &bull; Room 1</small></div><span className="rh-badge-teal">Next in Queue</span></div>
                  <div className="rh-preview-row"><div><strong>Token #106 &bull; Waiting</strong><small>Orthopaedics &bull; Room 5</small></div><span className="rh-badge-teal">Queued</span></div>
                </div>
              )}

              {activeTour === "abdm" && (
                <div className="rh-mock-panel active">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <strong style={{ color: "#5EEAD4" }}>ABDM / ABHA &amp; WhatsApp Cloud API</strong>
                    <span className="rh-badge-teal">Live Sync</span>
                  </div>
                  <div className="rh-preview-row"><div><strong>ABHA Health ID Linked</strong><small>91-4820-XXXX-1192 &bull; Consent Verified</small></div><span className="rh-badge-teal">ABDM Compliant</span></div>
                  <div className="rh-preview-row"><div><strong>WhatsApp: Tax Invoice PDF</strong><small>Sent to +91 98XXXXXX10</small></div><span className="rh-badge-teal">DELIVERED</span></div>
                  <div className="rh-preview-row"><div><strong>WhatsApp: Pathology Report PDF</strong><small>Signed digitally by Dr. Neha Kapoor</small></div><span className="rh-badge-teal">DELIVERED</span></div>
                </div>
              )}

              {activeTour === "website" && (
                <div className="rh-mock-panel active">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <strong style={{ color: "#5EEAD4" }}>Your Custom Branded Hospital Website</strong>
                    <span className="rh-badge-teal">Managed in 1 Place</span>
                  </div>
                  <div className="rh-preview-row"><div><strong>Your Hospital Brand, Logo &amp; Domain</strong><small>Bespoke frontend design tailored to your hospital identity</small></div><span className="rh-badge-teal">Custom UI</span></div>
                  <div className="rh-preview-row"><div><strong>Branches, Doctors &amp; Health Packages</strong><small>Live specialties, consultant profiles &amp; branch finder synced with HMS</small></div><span className="rh-badge-teal">1-Click Sync</span></div>
                  <div className="rh-preview-row"><div><strong>Direct Online Appointment &amp; Patient Portal</strong><small>Patients book slots &amp; download reports straight from your site</small></div><span className="rh-badge-teal">All-in-1 Control</span></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 30+ Modules Explorer */}
      <section className="rh-section" id="modules">
        <div className="container">
          <div className="rh-sec-head rh-reveal">
            <div className="rh-kicker">30+ Modules in One System</div>
            <h2>Unified Clinical, Financial &amp; Operational Workflows</h2>
            <p>No third-party add-ons required. Every department works on one synchronized database with role-based access control.</p>
          </div>

          <div className="rh-tabs">
            {[
              { key: "clinical" as ModuleTab, label: "OPD, IPD, ICU & OT" },
              { key: "pharma" as ModuleTab, label: "Pharmacy & Diagnostics" },
              { key: "maternity" as ModuleTab, label: "Maternity, HMIS & HR" },
              { key: "engagement" as ModuleTab, label: "Billing, Website & Engagement" },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                className={`rh-tab-btn ${activeTab === t.key ? "active" : ""}`}
                onClick={() => setActiveTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === "clinical" && (
            <div className="rh-grid-3">
              <div className="rh-card"><h4>OPD &amp; Digital EMR</h4><p>Appointments, live token queues, vitals, ICD-10 coding, digital prescriptions, and reusable Rx templates.</p></div>
              <div className="rh-card"><h4>IPD &amp; Ward Bed Board</h4><p>Admissions, bed boards, package charges, nursing notes, Medication Administration Records (MAR) &amp; discharge summaries.</p></div>
              <div className="rh-card"><h4>ICU / CCU / NICU &amp; OT</h4><p>Critical care monitoring, Operation Theatre scheduling, surgeon logs, and emergency/casualty workflows.</p></div>
            </div>
          )}
          {activeTab === "pharma" && (
            <div className="rh-grid-3">
              <div className="rh-card"><h4>FEFO Pharmacy &amp; HSN 3004</h4><p>Batch tracking, First-Expired-First-Out (FEFO), low-stock alerts, purchase returns, and 1-click prescription-to-bill.</p></div>
              <div className="rh-card"><h4>Pathology (50+ Lab Panels)</h4><p>Sample tracking, automated parameter ranges, digital doctor signatures, and instant portal/WhatsApp delivery.</p></div>
              <div className="rh-card"><h4>Radiology &amp; Blood Bank</h4><p>ECG, X-Ray, USG &amp; CT/MRI reporting plus donor registry and blood/component issue management.</p></div>
            </div>
          )}
          {activeTab === "maternity" && (
            <div className="rh-grid-3">
              <div className="rh-card"><h4>Maternity &amp; HMIS Registers</h4><p>End-to-end ANC visits, delivery, newborn care, PNC, government registers, and monthly HMIS portal reports.</p></div>
              <div className="rh-card"><h4>HR &amp; Indian Payroll</h4><p>Staff directory, attendance, duty rosters, and automated PF, ESI, PT &amp; TDS payroll compliance.</p></div>
              <div className="rh-card"><h4>Inventory &amp; Purchase ERP</h4><p>Vendor management, purchase orders, store stock tracking, and department issue ledgers.</p></div>
            </div>
          )}
          {activeTab === "engagement" && (
            <div className="rh-grid-3">
              <div className="rh-card"><h4>Custom Branded Hospital Website</h4><p>We design &amp; launch your hospital&apos;s custom frontend website (logo, branches, doctors, packages &amp; booking) &mdash; all managed from 1 place inside RayHMS.</p></div>
              <div className="rh-card"><h4>GST &amp; TPA Claims</h4><p>CGST/SGST/IGST splits, partial/split payments, GSTR-ready exports, and insurance/TPA claim tracking.</p></div>
              <div className="rh-card"><h4>WhatsApp &amp; Role-Based Access</h4><p>QR booking, automated WhatsApp PDFs, and granular RBAC across Doctor, Nurse, Pharmacy, Lab &amp; Admin portals.</p></div>
            </div>
          )}
        </div>
      </section>

      {/* ABDM & GST Compliance + Live Simulator */}
      <section className="rh-section-alt" id="compliance">
        <div className="container rh-grid-2" style={{ alignItems: "center" }}>
          <div className="rh-reveal">
            <img
              src="/assets/abdm-cloud.jpg"
              alt="ABDM and GST Healthcare Cloud Architecture"
              style={{ width: "100%", borderRadius: 16, boxShadow: "0 20px 44px rgba(8,27,51,0.12)", marginBottom: 22 }}
            />
            <div className="rh-kicker">ABDM &amp; Indian GST Compliance</div>
            <h2 className="rh-serif" style={{ fontSize: 32, color: "var(--rh-navy)", marginBottom: 10 }}>
              Built for ABHA Integration &amp; GSTR Filings
            </h2>
            <p style={{ color: "var(--rh-slate)", fontSize: 15 }}>
              Supports Ayushman Bharat Digital Mission (ABDM) ABHA creation, consent-based record sharing, and automated HSN/SAC tax invoices.
            </p>
          </div>
          <div className="rh-form-box rh-reveal">
            <h3 style={{ color: "var(--rh-navy)", marginBottom: 6 }}>Interactive GST Split Calculator</h3>
            <p style={{ fontSize: 13, color: "var(--rh-slate)", marginBottom: 16 }}>
              Test mixed Clinical (SAC 9993) + Pharmacy (HSN 3004) billing:
            </p>
            <div className="rh-form-row">
              <div className="rh-field">
                <label>OPD Consultation (Exempt) &#8377;</label>
                <input type="number" value={opdAmt} min={0} step={10} onChange={(e) => setOpdAmt(parseFloat(e.target.value) || 0)} />
              </div>
              <div className="rh-field">
                <label>Pharmacy (12% GST) &#8377;</label>
                <input type="number" value={pharmaAmt} min={0} step={10} onChange={(e) => setPharmaAmt(parseFloat(e.target.value) || 0)} />
              </div>
            </div>
            <div className="rh-field">
              <label>Tax Jurisdiction</label>
              <select value={taxMode} onChange={(e) => setTaxMode(e.target.value as "intra" | "inter")}>
                <option value="intra">Intra-State (CGST 6% + SGST 6%)</option>
                <option value="inter">Inter-State (IGST 12%)</option>
              </select>
            </div>
            <div style={{ background: "var(--rh-navy)", color: "#fff", padding: 16, borderRadius: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                <span>Exempt Clinical:</span><strong>&#8377;{safeOpd.toFixed(2)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                <span>Taxable Base:</span><strong>&#8377;{safePharma.toFixed(2)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
                <span>{taxMode === "intra" ? `CGST ₹${halfTax} + SGST ₹${halfTax}` : `IGST ₹${gstTax.toFixed(2)} (12%)`}</span>
                <strong>&#8377;{gstTax.toFixed(2)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 8, color: "#5EEAD4" }}>
                <strong>Grand Total:</strong><strong>&#8377;{grandTotal.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SaaS & Dedicated Plans (No Free Trial) */}
      <section className="rh-section" id="pricing">
        <div className="container">
          <div className="rh-sec-head rh-reveal">
            <div className="rh-kicker">Transparent Cloud SaaS &amp; Dedicated Plans</div>
            <h2>Flexible Plans for Every Hospital Scale</h2>
            <p>Available as managed Cloud SaaS or Dedicated / On-Premise deployment. Contact our team for a live walkthrough.</p>
          </div>
          <div className="rh-grid-3">
            <div className="rh-edition rh-reveal">
              <div>
                <span className="rh-edition-tag">Cloud SaaS &bull; Clinics</span>
                <h3>Clinic &amp; OPD Plan</h3>
                <div className="rh-price-val">&#8377;2,999 <span>/ month</span></div>
                <ul className="rh-list">
                  <li>OPD, Appointments &amp; Digital EMR</li>
                  <li>OPD Live Token Queue &amp; Voice</li>
                  <li>GST-Ready Billing &amp; FY Invoicing</li>
                  <li>Patient Portal &amp; WhatsApp Alerts</li>
                </ul>
              </div>
              <a href="#demo" className="rh-btn rh-btn-dark">Book Live Demo</a>
            </div>
            <div className="rh-edition featured rh-reveal">
              <div>
                <span className="rh-edition-tag">Most Popular &bull; Full Hospital</span>
                <h3>Hospital Pro SaaS</h3>
                <div className="rh-price-val">&#8377;6,999 <span>/ month</span></div>
                <ul className="rh-list">
                  <li>All 30+ Modules (OPD, IPD, ICU, OT)</li>
                  <li>FEFO Pharmacy + Pathology &amp; Radiology</li>
                  <li>ABDM / ABHA &amp; Maternity HMIS</li>
                  <li>HR &amp; Payroll (PF/ESI/PT/TDS) + TPA</li>
                  <li>Custom Branded Hospital Website</li>
                </ul>
              </div>
              <a href="#demo" className="rh-btn rh-btn-primary" style={{ width: "100%" }}>Talk to Sales &amp; Book Demo</a>
            </div>
            <div className="rh-edition rh-reveal">
              <div>
                <span className="rh-edition-tag">On-Premise / Multi-Branch</span>
                <h3>Enterprise Dedicated</h3>
                <div className="rh-price-val">Custom <span>/ License</span></div>
                <ul className="rh-list">
                  <li>Dedicated Server or On-Premise LAN</li>
                  <li>Multi-Branch Centralized Control</li>
                  <li>Meta WhatsApp Cloud API Setup</li>
                  <li>Dedicated Implementation &amp; SLA</li>
                </ul>
              </div>
              <a href="#demo" className="rh-btn rh-btn-dark">Request Enterprise Quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* Book Live Demo Form */}
      <section className="rh-section-alt" id="demo">
        <div className="container rh-grid-2" style={{ alignItems: "start" }}>
          <div className="rh-reveal">
            <div className="rh-kicker">Raylancer Services OPC Private Limited</div>
            <h2 className="rh-serif" style={{ fontSize: 34, color: "var(--rh-navy)", marginBottom: 14 }}>
              Book Your Guided RayHMS Demo
            </h2>
            <p style={{ color: "var(--rh-slate)", fontSize: 15.5, marginBottom: 18 }}>
              Engineered and supported by <strong>Raylancer Services OPC Private Limited</strong> (
              <a href="https://raylancer.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--rh-teal)", fontWeight: 600 }}>
                raylancer.com
              </a>
              ). Schedule a live walkthrough with our healthcare implementation specialists.
            </p>
            <div className="rh-card">
              <h4>Direct Sales &amp; Support</h4>
              <p>
                <strong>Raylancer Services OPC Private Limited</strong><br />
                Product: <a href="https://rayhms.com" style={{ color: "var(--rh-teal)" }}>rayhms.com</a> &bull; Company:{" "}
                <a href="https://raylancer.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--rh-teal)" }}>raylancer.com</a><br />
                Email: <a href={`mailto:${salesEmail}`} style={{ color: "var(--rh-teal)", fontWeight: 600 }}>{salesEmail}</a> &bull; WhatsApp:{" "}
                <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" style={{ color: "#15803D", fontWeight: 600 }}>{waDisplay}</a>
              </p>
            </div>
          </div>
          <div className="rh-form-box rh-reveal">
            <h3 style={{ marginBottom: 6, color: "var(--rh-navy)" }}>Talk to Sales / Schedule Demo</h3>
            <p style={{ fontSize: 13.5, color: "var(--rh-slate)", marginBottom: 18 }}>
              Share your hospital requirements and we&apos;ll arrange a live session.
            </p>
            {demoSubmitted && (
              <div style={{ background: "#CCFBF1", color: "#0F766E", padding: "12px 14px", borderRadius: 8, marginBottom: 14, fontSize: 13.5 }}>
                <strong>Thank you, {demoSubmitted.name}!</strong> Your live demo request for{" "}
                <strong>{demoSubmitted.hosp}</strong> has been recorded. Our team at{" "}
                <strong>Raylancer Services OPC Private Limited</strong> will contact you shortly.
              </div>
            )}
            <form onSubmit={handleDemoSubmit}>
              <div className="rh-field">
                <label>Hospital / Clinic Name *</label>
                <input type="text" value={demoHosp} onChange={(e) => setDemoHosp(e.target.value)} placeholder="e.g. City Care Hospital" required />
              </div>
              <div className="rh-form-row">
                <div className="rh-field">
                  <label>Contact Person *</label>
                  <input type="text" value={demoName} onChange={(e) => setDemoName(e.target.value)} placeholder="Full Name" required />
                </div>
                <div className="rh-field">
                  <label>Mobile / WhatsApp *</label>
                  <input type="tel" value={demoPhone} onChange={(e) => setDemoPhone(e.target.value)} placeholder="+91 98XXXXXXXX" required />
                </div>
              </div>
              <div className="rh-form-row">
                <div className="rh-field">
                  <label>Email *</label>
                  <input type="email" value={demoEmail} onChange={(e) => setDemoEmail(e.target.value)} placeholder="admin@hospital.com" required />
                </div>
                <div className="rh-field">
                  <label>Plan Interest</label>
                  <select value={demoPlan} onChange={(e) => setDemoPlan(e.target.value)}>
                    <option>Clinic &amp; OPD Plan (&#8377;2,999/mo)</option>
                    <option>Hospital Pro SaaS (&#8377;6,999/mo)</option>
                    <option>Enterprise Dedicated / On-Premise</option>
                  </select>
                </div>
              </div>
              <button type="submit" disabled={submitting} className="rh-btn rh-btn-primary" style={{ width: "100%" }}>
                {submitting ? "Submitting..." : "Request Live Demo"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="rh-section" id="faq">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="rh-sec-head rh-reveal">
            <div className="rh-kicker">Questions &amp; Answers</div>
            <h2>Frequently Asked Questions</h2>
          </div>
          {[
            { q: "Do you offer both Cloud SaaS and On-Premise deployment?", a: "Yes. You can start with our managed Cloud SaaS plans (starting at ₹2,999/month) or choose a Dedicated / On-Premise deployment for multi-specialty hospitals." },
            { q: "Is ABDM / ABHA and Indian GST supported out of the box?", a: "Yes. RayHMS includes ABDM/ABHA health record workflows, HSN/SAC tax classification, automated CGST/SGST/IGST splits, and GSTR-ready billing exports." },
            { q: "Do you also provide a custom hospital frontend website?", a: "Yes. We design and launch a custom-branded public hospital website (logo, branches, doctors, health packages, and appointment booking) managed from 1 place inside RayHMS." },
          ].map((item, idx) => (
            <div key={idx} className={`rh-faq-item ${openFaq === idx ? "open" : ""}`}>
              <button type="button" className="rh-faq-q" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                {item.q} <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
              <div className="rh-faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="rh-footer">
        <div className="container">
          <div className="rh-footer-grid">
            <div>
              <img src="/assets/rayhms-logo.png" alt="RayHMS" style={{ height: 44, background: "#FFFFFF", padding: "6px 12px", borderRadius: 10, marginBottom: 14 }} />
              <p style={{ color: "#94A3B8", lineHeight: 1.7, margin: "0 0 12px" }}>
                <strong>RayHMS</strong> &mdash; Complete Indian Hospital ERP engineered by{" "}
                <strong>Raylancer Services OPC Private Limited</strong>.
              </p>
              <p style={{ margin: 0 }}>
                Company Website:{" "}
                <a href="https://raylancer.com" target="_blank" rel="noopener noreferrer" style={{ color: "#5EEAD4" }}>
                  https://raylancer.com
                </a>
              </p>
            </div>
            <div>
              <h5>Platform</h5>
              <ul>
                <li><a href="#product-tour">Interactive Product Tour</a></li>
                <li><a href="#modules">30+ HMS Modules</a></li>
                <li><a href="#compliance">ABDM &amp; GST Engine</a></li>
                <li><a href="#pricing">SaaS &amp; Enterprise Plans</a></li>
              </ul>
            </div>
            <div>
              <h5>Company</h5>
              <ul>
                <li><a href="https://raylancer.com" target="_blank" rel="noopener noreferrer">Raylancer Services OPC Private Limited</a></li>
                <li><a href="https://rayhms.com">rayhms.com</a></li>
                <li><a href={`mailto:${salesEmail}`}>{salesEmail}</a></li>
                <li><a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp: {waDisplay}</a></li>
                <li><a href="#demo">Book Live Demo</a></li>
                <li><a href="/admin">Admin Inquiry Panel</a></li>
              </ul>
            </div>
          </div>
          <div className="rh-footer-bottom">
            <span>&copy; {new Date().getFullYear()} Raylancer Services OPC Private Limited. All rights reserved.</span>
            <span>RayHMS (rayhms.com) &bull; Parent Company: raylancer.com</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Chatbox (+91 83182 70300) */}
      <div className="rh-wa-wrap">
        {waOpen && (
          <div className="rh-wa-box" role="dialog" aria-label="RayHMS WhatsApp Chat">
            <div className="rh-wa-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>RayHMS Sales &amp; Support</div>
                <div style={{ fontSize: 11, opacity: 0.85 }}>+91 83182 70300 &bull; Typically replies fast</div>
              </div>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                style={{ background: "none", border: 0, color: "#fff", fontSize: 18, cursor: "pointer" }}
                aria-label="Close WhatsApp Chat"
              >
                &times;
              </button>
            </div>
            <div className="rh-wa-body">
              <div className="rh-wa-msg">
                Hello! Ask us about RayHMS Cloud SaaS, On-Premise deployment, Indian GST billing, or a Custom Hospital Website.
              </div>
              <div className="rh-wa-chips">
                {[
                  "Book a Live Demo",
                  "Cloud SaaS Pricing",
                  "On-Premise Quote",
                  "Custom Hospital Website",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="rh-wa-chip"
                    onClick={() => setWaText(`Hi RayHMS team, I want details on: ${preset}`)}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
            <div className="rh-wa-foot">
              <input
                type="text"
                value={waText}
                onChange={(e) => setWaText(e.target.value)}
                placeholder="Type your message..."
              />
              <button type="button" className="rh-wa-send" onClick={() => openWhatsApp(waText)}>
                Send
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          className="rh-wa-fab"
          onClick={() => setWaOpen(!waOpen)}
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp (+91 83182 70300)"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.84 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43zM12.07 21.8h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.69.97.99-3.6-.24-.37a9.89 9.89 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.85-9.93 9.85zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/>
          </svg>
        </button>
      </div>
    </>
  );
}
