"use client";

import React, { useEffect, useState } from "react";

type TourKey = "dashboard" | "gst" | "queue" | "emr" | "website";

const TOUR_ITEMS: { key: TourKey; label: string; tag: string; title: string; desc: string }[] = [
  {
    key: "dashboard",
    label: "1. Hospital OS Dashboard",
    tag: "Engine 2 · RayHMS Cloud",
    title: "Live OPD, IPD, Pharmacy & Collection Command Center",
    desc: "Doctors, receptionists, nurses, and billing desks work on one real-time role-based cloud system from any desktop, tablet, or phone.",
  },
  {
    key: "website",
    label: "2. Custom Hospital Website",
    tag: "Engine 1 · yourhospital.com",
    title: "Your Branded Patient Website Synced to Reception",
    desc: "Live on your own domain (cityhospital.com) displaying doctors, departments, and online appointment requests directly into your front desk.",
  },
  {
    key: "gst",
    label: "3. Dual-Engine Indian GST",
    tag: "100% CA & GSTR-1 Ready",
    title: "0% Exempt Clinical + Taxable Pharmacy Auto-Split",
    desc: "Sequential FY invoice numbers (HOSP/26-27/00001) resetting April 1st, automatic CGST/SGST/IGST split, and 1-click CA export.",
  },
  {
    key: "queue",
    label: "4. Lobby TV & Voice Queue",
    tag: "Zero Crowded Corridors",
    title: "Automated Waiting Room TV Display & Voice Callouts",
    desc: "Clear automated voice announcements ('Token Number 12, please proceed to Room 3') keep your OPD waiting area calm and orderly.",
  },
  {
    key: "emr",
    label: "5. 10-Second Rapid EMR",
    tag: "WhatsApp Rx Delivery",
    title: "Pre-Loaded Indian Drugs & Instant WhatsApp PDF Rx",
    desc: "Search Dolo, Pan-D, Augmentin with 1-click 1-0-1 schedules, record vitals, and send clean PDF prescriptions straight to patient WhatsApp.",
  },
];

const FEATURE_MODULES = [
  {
    id: "gst-billing",
    num: "01",
    icon: "🧾",
    title: "Dual-Engine Indian GST Billing",
    points: [
      {
        label: "Exempt & Taxable Separation",
        text: "Automatically applies 0% GST (Nil-rated) on clinical consultations and beds, while accurately splitting CGST/SGST/IGST on retail pharmacy items.",
      },
      {
        label: "Sequential Financial Year Invoices",
        text: "Proper audit-proof numbering resetting every April 1st (HOSP/26-27/00001).",
      },
      {
        label: "CA-Ready Reports",
        text: "1-click export of GSTR-1 summaries, HSN/SAC breakdowns, and Tally-compatible data sheets.",
      },
    ],
  },
  {
    id: "whatsapp-engagement",
    num: "02",
    icon: "💬",
    title: "WhatsApp Patient Engagement",
    sub: "No More Lost Paperwork",
    points: [
      {
        label: "Instant Digital Prescriptions",
        text: "Doctors finalize consultations; patients receive clear, legible PDF prescriptions directly on WhatsApp.",
      },
      {
        label: "Automated Notifications",
        text: "Token booking confirmations, OPD visit reminders, and discharge summaries sent instantly.",
      },
      {
        label: "Diagnostic Report Delivery",
        text: "Share verified pathology and radiology PDFs without crowding the delivery counter.",
      },
    ],
  },
  {
    id: "tv-queue",
    num: "03",
    icon: "📺",
    title: "Waiting Room TV Display & Voice Token Calling",
    points: [
      {
        label: "No More Crowded Corridors",
        text: "Transform any lobby TV into an automated patient queue display.",
      },
      {
        label: "Voice Announcements",
        text: "Clear, automated voice callouts (\"Token Number 12, please proceed to Room 3\") to keep patient flow smooth and orderly.",
      },
    ],
  },
  {
    id: "clinics-opd",
    num: "04",
    icon: "⚡",
    title: "10-Second Rapid Prescriptions (EMR)",
    points: [
      {
        label: "Pre-Loaded Indian Drug Catalog",
        text: "Instant search and auto-complete across standard brand and generic medicines (Dolo, Pan-D, Augmentin, etc.).",
      },
      {
        label: "Smart Dosage Schedules",
        text: "Quick 1-click selections for dosage timing (1-0-1, Before Food / After Food).",
      },
      {
        label: "Clinical Notes & Vitals",
        text: "Track patient history, blood pressure, pulse, complaints, and allergies in one clean view.",
      },
    ],
  },
  {
    id: "hospitals-ipd",
    num: "05",
    icon: "🏥",
    title: "In-Patient (IPD) & Bed Management",
    points: [
      {
        label: "Visual Bed Matrix",
        text: "Live color-coded occupancy tracking across General Wards, Semi-Private, ICU, and CCU.",
      },
      {
        label: "Admission to Discharge",
        text: "Track daily doctor rounds, nursing notes, procedure charges, and unified final discharge invoices.",
      },
      {
        label: "TPA & Cashless Mediclaim Ready",
        text: "Streamlined pre-auth logging, co-payment tracking, and corporate billing ledgers.",
      },
    ],
  },
];

const BEFORE_AFTER = [
  {
    old: "Paper prescription pads get misplaced or are illegible",
    now: "Clean digital PDF prescriptions delivered via WhatsApp",
  },
  {
    old: "Crowded reception counters and confused waiting rooms",
    now: "Automated TV token screen with voice announcements",
  },
  {
    old: "CA struggles with manual GST and pharmacy reconciliation",
    now: "Automated dual-engine GST invoices & 1-click GSTR-1 reports",
  },
  {
    old: "Separate vendors for your website and billing software",
    now: "Everything bundled under your own domain name",
  },
  {
    old: "Complex on-premise servers with expensive maintenance",
    now: "100% cloud-hosted, secure, and accessible from any device",
  },
];

const PRICING_PLANS = [
  {
    name: "Clinic & OPD Suite",
    badge: "Solo & Polyclinics",
    price: "₹14,999",
    period: "/ year",
    altPrice: "or ₹1,499 / month",
    bestFor: "Best for solo practitioners, polyclinics, and diagnostic centers.",
    popular: false,
    features: [
      "Branded Doctor / Clinic Website on Custom Domain",
      "Unlimited OPD Patient Billing & Records",
      "Rapid e-Prescription (EMR) Module",
      "WhatsApp Appointment & Rx Alerts",
      "GST Tax Invoices & Thermal Printing",
      "Free Cloud Hosting & SSL",
    ],
    cta: "Book Clinic Suite Demo",
  },
  {
    name: "Nursing Home Suite",
    badge: "Most Popular",
    price: "₹29,999",
    period: "/ year",
    altPrice: "or ₹2,999 / month",
    bestFor: "Best for 10 to 30 bed hospitals, maternity homes, and surgical clinics.",
    popular: true,
    features: [
      "Everything in Clinic Suite +",
      "Full IPD & Visual Bed Management (ICU, Wards)",
      "OT Scheduling & Nursing Station Logs",
      "Waiting Room TV Queue & Voice Calling Display",
      "Integrated Pharmacy & Stock Inventory",
      "Pathology & Lab Report Generation",
    ],
    cta: "Book Nursing Home Demo",
  },
  {
    name: "Multi-Specialty Hospital Suite",
    badge: "30+ Beds & Chains",
    price: "₹49,999",
    period: "/ year",
    altPrice: "or Custom Quote",
    bestFor: "Best for 30+ bed multi-specialty hospitals and healthcare networks.",
    popular: false,
    features: [
      "Everything in Nursing Home Suite +",
      "Multi-Counter Billing & Cashier Drawers",
      "TPA, Insurance & Cashless Desk Workflows",
      "Multi-Branch Centralized Reporting",
      "Dedicated Account Manager & Priority Phone Support",
    ],
    cta: "Request Enterprise Quote",
  },
];

const FAQS = [
  {
    q: "Do I need to buy expensive servers or special computers?",
    a: "Not at all. RayHMS runs securely on the cloud. You can use any existing desktop, laptop, tablet, or mobile phone with an internet connection. It works with all standard laser, inkjet, and thermal receipt printers.",
  },
  {
    q: "Will my hospital get its own website?",
    a: "Yes! Every package includes a custom domain (yourhospital.com) with a dedicated patient website where people can view your doctors, services, and request appointments online.",
  },
  {
    q: "Is this compliant with Indian GST rules?",
    a: "Yes. RayHMS features a built-in Indian GST engine that automatically separates tax-exempt clinical services from taxable retail pharmacy items, generates sequential financial year invoice numbers, and exports GSTR-1-ready files.",
  },
  {
    q: "How long does setup and training take?",
    a: "Your hospital website and HMS are configured and live within 24 to 48 hours. Our team provides remote staff onboarding so your reception and clinical team can start billing on day one.",
  },
];

export default function HomePage() {
  const [activeTour, setActiveTour] = useState<TourKey>("dashboard");
  const [opdAmt, setOpdAmt] = useState<number>(500);
  const [pharmaAmt, setPharmaAmt] = useState<number>(200);
  const [taxMode, setTaxMode] = useState<"intra" | "inter">("intra");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [demoHosp, setDemoHosp] = useState("");
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPlan, setDemoPlan] = useState("Nursing Home Suite (₹29,999/year)");
  const [demoMessage, setDemoMessage] = useState("");
  const [demoSubmitted, setDemoSubmitted] = useState<{ name: string; hosp: string; emailSent?: boolean } | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [waOpen, setWaOpen] = useState<boolean>(false);
  const [waText, setWaText] = useState<string>("Hi RayHMS team, I would like to book a live 1-on-1 demo.");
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
        { threshold: 0.08 }
      );
      reveals.forEach((el) => obs.observe(el));
      return () => obs.disconnect();
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }, []);

  const openWhatsApp = (msg: string) => {
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const selectPlanAndScroll = (planLabel: string) => {
    setDemoPlan(planLabel);
    const el = document.getElementById("demo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
          message: demoMessage,
        }),
      });
      const data = await res.json();
      setDemoSubmitted({ name: demoName, hosp: demoHosp, emailSent: Boolean(data?.inquiry?.emailSent) });
      setDemoHosp("");
      setDemoName("");
      setDemoPhone("");
      setDemoEmail("");
      setDemoMessage("");
    } finally {
      setSubmitting(false);
    }
  };

  const currentTour = TOUR_ITEMS.find((t) => t.key === activeTour) || TOUR_ITEMS[0];

  return (
    <>
      {/* 1. Sticky Header */}
      <header className="rh-header">
        <div className="container rh-nav-wrap">
          <a href="#" className="rh-brand-lockup" aria-label="RayHMS Home">
            <span className="rh-brand-mark">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M3 12h18" />
                <rect x="3" y="3" width="18" height="18" rx="5" strokeOpacity="0.35" />
              </svg>
            </span>
            <span className="rh-brand-text">
              Ray<strong>HMS</strong>
            </span>
          </a>

          <ul className="rh-nav">
            <li><a href="#modules">Features &amp; Modules</a></li>
            <li><a href="#clinics-opd">For Clinics (OPD)</a></li>
            <li><a href="#hospitals-ipd">For Hospitals (IPD &amp; Beds)</a></li>
            <li><a href="#gst-billing">GST &amp; Billing</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>

          <div className="rh-nav-actions">
            <a href="#live-tour" className="rh-btn rh-btn-outline">Live Demo</a>
            <a href="#demo" className="rh-btn rh-btn-primary">Get Started / Book Free Demo</a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section (First Fold) */}
      <section className="rh-hero">
        <div className="container">
          <div className="rh-hero-grid">
            <div className="rh-reveal is-visible">
              <div className="rh-badge">✦ All-in-One Healthcare OS &amp; Branded Hospital Website</div>
              <h1>The Smarter Way to Run Your Hospital &amp; Clinic.</h1>
              <p className="rh-hero-sub">
                Manage OPD, IPD, GST billing, and pharmacy in one unified cloud system — while giving your facility a modern patient website under your own domain (<strong>yourhospital.com</strong>).
              </p>

              <div className="rh-cta-row">
                <a href="#demo" className="rh-btn rh-btn-teal rh-btn-lg">
                  Book a Live 1-on-1 Demo
                </a>
                <button
                  type="button"
                  onClick={() => openWhatsApp("Hi RayHMS team, I want to see a live 1-on-1 demo for my hospital/clinic.")}
                  className="rh-btn rh-btn-wa rh-btn-lg"
                >
                  Chat on WhatsApp
                </button>
              </div>

              <div className="rh-trust-strip">
                <span>✓ 100% Indian GST &amp; CA Ready</span>
                <span>✓ WhatsApp Rx Delivery</span>
                <span>✓ Zero Server Hardware Required</span>
                <span>✓ Deployed in 48 Hours</span>
              </div>
            </div>

            {/* Hero Double-Engine Visual */}
            <div className="rh-hero-visual rh-reveal is-visible">
              <div className="rh-dual-preview">
                <div className="rh-dual-card rh-dual-web">
                  <div className="rh-dual-bar">
                    <span className="rh-dot-r" /><span className="rh-dot-y" /><span className="rh-dot-g" />
                    <small>https://cityhospital.com</small>
                  </div>
                  <div className="rh-dual-body">
                    <span className="rh-pill-mini">Engine 1 · Public Hospital Website</span>
                    <h4>City Multi-Specialty Hospital</h4>
                    <p>Doctors Directory • Departments • Online OPD Booking</p>
                    <div className="rh-mini-slots">
                      <span>10:30 AM</span><span>11:00 AM</span><span>05:30 PM</span>
                    </div>
                  </div>
                </div>

                <div className="rh-sync-connector">
                  <span>⇄ Synced in Real Time</span>
                </div>

                <div className="rh-dual-card rh-dual-os">
                  <div className="rh-dual-bar">
                    <span className="rh-dot-r" /><span className="rh-dot-y" /><span className="rh-dot-g" />
                    <small>RayHMS Cloud OS · Reception &amp; Billing</small>
                  </div>
                  <div className="rh-dual-body">
                    <span className="rh-pill-mini rh-pill-teal">Engine 2 · Hospital Operating System</span>
                    <div className="rh-kpi-mini-row">
                      <div><strong>42</strong><small>OPD Tokens</small></div>
                      <div><strong>24 / 30</strong><small>IPD Beds</small></div>
                      <div><strong>HOSP/26-27</strong><small>GST Ready</small></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Core Differentiator: "The Double Engine" */}
      <section className="rh-section rh-section-ivory" id="double-engine">
        <div className="container">
          <div className="rh-section-head rh-reveal">
            <span className="rh-eyebrow">The Core Differentiator · The Double Engine</span>
            <h2>&ldquo;Most software gives you a backend. We give you an entire digital hospital.&rdquo;</h2>
            <p>One unified platform that powers your patient-facing brand online and every clinical, nursing, and billing desk inside.</p>
          </div>

          <div className="rh-engine-grid">
            <div className="rh-engine-card rh-reveal">
              <div className="rh-engine-tag">Engine 1</div>
              <h3>Your Public Hospital Website</h3>
              <ul className="rh-check-list">
                <li>Live under your own custom domain (<strong>cityhospital.com</strong>).</li>
                <li>Modern, mobile-responsive design displaying doctors, departments, and services.</li>
                <li>Direct online patient appointment booking synced into your reception panel.</li>
              </ul>
            </div>

            <div className="rh-engine-card rh-engine-card-dark rh-reveal">
              <div className="rh-engine-tag rh-engine-tag-teal">Engine 2</div>
              <h3>Your Hospital Operating System (RayHMS)</h3>
              <ul className="rh-check-list rh-check-list-light">
                <li>Complete operational backend for doctors, receptionists, nurses, and billing desks.</li>
                <li>Secure, role-based cloud access from any desktop, tablet, or phone.</li>
                <li>Zero local server hardware required — automatic cloud backups &amp; SSL included.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Key Feature Modules (Visual Cards with Icons) */}
      <section className="rh-section" id="modules">
        <div className="container">
          <div className="rh-section-head rh-reveal">
            <span className="rh-eyebrow">Key Feature Modules</span>
            <h2>Everything Needed for Indian Clinics, Nursing Homes &amp; Hospitals</h2>
            <p>Purpose-built workflows that eliminate paper clutter, waiting room chaos, and CA reconciliation headaches.</p>
          </div>

          <div className="rh-modules-grid">
            {FEATURE_MODULES.map((mod) => (
              <div key={mod.id} id={mod.id} className="rh-module-card rh-reveal">
                <div className="rh-module-top">
                  <span className="rh-module-icon" aria-hidden="true">{mod.icon}</span>
                  <span className="rh-module-num">Module {mod.num}</span>
                </div>
                <h3>{mod.title}</h3>
                {mod.sub && <div className="rh-module-sub">{mod.sub}</div>}
                <ul className="rh-module-points">
                  {mod.points.map((pt) => (
                    <li key={pt.label}>
                      <strong>{pt.label}:</strong> {pt.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interactive 5-Screen Product Tour */}
          <div className="rh-tour-box rh-reveal" id="live-tour">
            <div className="rh-tour-head">
              <div>
                <span className="rh-eyebrow">Interactive Product Walkthrough</span>
                <h3>Click Any Screen to Explore RayHMS</h3>
              </div>
              <a href="#demo" className="rh-btn rh-btn-primary">Book Guided Walkthrough</a>
            </div>
            <div className="rh-tour-tabs">
              {TOUR_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTour(item.key)}
                  className={`rh-tour-tab ${activeTour === item.key ? "active" : ""}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="rh-tour-stage">
              <div className="rh-tour-copy">
                <span className="rh-pill-mini rh-pill-teal">{currentTour.tag}</span>
                <h4>{currentTour.title}</h4>
                <p>{currentTour.desc}</p>
              </div>
              <div className="rh-tour-preview">
                {activeTour === "dashboard" && (
                  <div className="rh-mock-panel">
                    <div className="rh-mock-row"><strong>Today&apos;s OPD</strong><span>48 Patients</span></div>
                    <div className="rh-mock-row"><strong>Occupied Beds</strong><span>24 / 30 (ICU 5/6)</span></div>
                    <div className="rh-mock-row"><strong>Net GST Collection</strong><span>₹1,42,850</span></div>
                  </div>
                )}
                {activeTour === "website" && (
                  <div className="rh-mock-panel">
                    <div className="rh-mock-row"><strong>Domain</strong><span>yourhospital.com (SSL Active)</span></div>
                    <div className="rh-mock-row"><strong>Doctors Listed</strong><span>14 Specialists</span></div>
                    <div className="rh-mock-row"><strong>Online Bookings</strong><span>Auto-Synced to Reception</span></div>
                  </div>
                )}
                {activeTour === "gst" && (
                  <div className="rh-mock-panel">
                    <div className="rh-mock-row"><strong>Invoice No</strong><span>HOSP/26-27/00142</span></div>
                    <div className="rh-mock-row"><strong>OPD Consultation (SAC 9993)</strong><span>0% GST Exempt</span></div>
                    <div className="rh-mock-row"><strong>Retail Pharmacy (HSN 3004)</strong><span>12% CGST + SGST</span></div>
                  </div>
                )}
                {activeTour === "queue" && (
                  <div className="rh-mock-panel">
                    <div className="rh-mock-row"><strong>Now Calling</strong><span>Token #12 → Room 3 (Voice On)</span></div>
                    <div className="rh-mock-row"><strong>Next in Queue</strong><span>Token #13, #14</span></div>
                    <div className="rh-mock-row"><strong>Display Mode</strong><span>Any Smart TV / HDMI Screen</span></div>
                  </div>
                )}
                {activeTour === "emr" && (
                  <div className="rh-mock-panel">
                    <div className="rh-mock-row"><strong>Rx Search</strong><span>Tab. Dolo 650mg · 1-0-1 (After Food)</span></div>
                    <div className="rh-mock-row"><strong>Vitals</strong><span>BP 120/80 · Pulse 74 bpm</span></div>
                    <div className="rh-mock-row"><strong>WhatsApp Rx</strong><span>Delivered as PDF to Patient</span></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Indian GST Split Calculator */}
          <div className="rh-gst-calc rh-reveal">
            <div className="rh-gst-calc-left">
              <span className="rh-eyebrow">Live Indian GST Simulator</span>
              <h3>See Dual-Engine GST Separation in Action</h3>
              <p>Test how RayHMS keeps clinical consultation fees at 0% GST while calculating CGST/SGST or IGST on pharmacy items.</p>
              <div className="rh-calc-inputs">
                <label>
                  OPD / Bed Charges (₹ — 0% Exempt)
                  <input type="number" min={0} value={opdAmt} onChange={(e) => setOpdAmt(Number(e.target.value))} />
                </label>
                <label>
                  Retail Pharmacy (₹ — 12% GST)
                  <input type="number" min={0} value={pharmaAmt} onChange={(e) => setPharmaAmt(Number(e.target.value))} />
                </label>
                <div className="rh-calc-mode">
                  <button type="button" className={taxMode === "intra" ? "active" : ""} onClick={() => setTaxMode("intra")}>Intra-State (CGST + SGST)</button>
                  <button type="button" className={taxMode === "inter" ? "active" : ""} onClick={() => setTaxMode("inter")}>Inter-State (IGST)</button>
                </div>
              </div>
            </div>
            <div className="rh-gst-calc-right">
              <div className="rh-inv-preview">
                <div className="rh-inv-head">
                  <strong>TAX INVOICE</strong>
                  <span>HOSP/26-27/00001</span>
                </div>
                <div className="rh-inv-line"><span>Clinical Consultation (SAC 9993 · 0% GST)</span><span>₹{safeOpd.toFixed(2)}</span></div>
                <div className="rh-inv-line"><span>Pharmacy Medicines (HSN 3004)</span><span>₹{safePharma.toFixed(2)}</span></div>
                {taxMode === "intra" ? (
                  <>
                    <div className="rh-inv-line rh-inv-tax"><span>CGST @ 6%</span><span>₹{halfTax}</span></div>
                    <div className="rh-inv-line rh-inv-tax"><span>SGST @ 6%</span><span>₹{halfTax}</span></div>
                  </>
                ) : (
                  <div className="rh-inv-line rh-inv-tax"><span>IGST @ 12%</span><span>₹{gstTax.toFixed(2)}</span></div>
                )}
                <div className="rh-inv-total"><span>Grand Total</span><span>₹{grandTotal.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Before vs. After (High-Converting Comparison) */}
      <section className="rh-section rh-section-ivory" id="comparison">
        <div className="container">
          <div className="rh-section-head rh-reveal">
            <span className="rh-eyebrow">Before vs. After</span>
            <h2>Why Hospitals Switch to RayHMS</h2>
            <p>Replace disconnected tools, paper chaos, and expensive local servers with one predictable cloud system.</p>
          </div>

          <div className="rh-compare-wrap rh-reveal">
            <table className="rh-compare-table">
              <thead>
                <tr>
                  <th>The Old, Manual Way</th>
                  <th>The RayHMS Way</th>
                </tr>
              </thead>
              <tbody>
                {BEFORE_AFTER.map((row) => (
                  <tr key={row.old}>
                    <td className="rh-old-cell"><span className="rh-x-mark">✕</span> {row.old}</td>
                    <td className="rh-new-cell"><span className="rh-v-mark">✓</span> {row.now}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Transparent, Predictable Pricing */}
      <section className="rh-section" id="pricing">
        <div className="container">
          <div className="rh-section-head rh-reveal">
            <span className="rh-eyebrow">Transparent, Predictable Pricing</span>
            <h2>Simple Annual &amp; Monthly Plans</h2>
            <p>(No per-bill meters, no invoice limits, no unexpected charges)</p>
          </div>

          <div className="rh-pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.name} className={`rh-price-card rh-reveal ${plan.popular ? "rh-price-popular" : ""}`}>
                <div className="rh-price-badge">{plan.badge}</div>
                <h3>{plan.name}</h3>
                <p className="rh-price-best">{plan.bestFor}</p>
                <div className="rh-price-val">
                  <strong>{plan.price}</strong>
                  <span>{plan.period}</span>
                </div>
                <div className="rh-price-alt">{plan.altPrice}</div>
                <ul className="rh-price-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>✓ {feat}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => selectPlanAndScroll(`${plan.name} (${plan.price}${plan.period})`)}
                  className={`rh-btn rh-btn-full ${plan.popular ? "rh-btn-teal" : "rh-btn-primary"}`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Social Proof & FAQ Section */}
      <section className="rh-section rh-section-ivory" id="faq">
        <div className="container">
          <div className="rh-section-head rh-reveal">
            <span className="rh-eyebrow">Social Proof &amp; FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p>Trusted by clinics, maternity homes, and multi-specialty hospitals across India.</p>
          </div>

          <div className="rh-faq-list rh-reveal">
            {FAQS.map((item, idx) => (
              <div key={item.q} className={`rh-faq-item ${openFaq === idx ? "open" : ""}`}>
                <button
                  type="button"
                  className="rh-faq-q"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>Q: {item.q}</span>
                  <span>{openFaq === idx ? "−" : "+"}</span>
                </button>
                {openFaq === idx && (
                  <div className="rh-faq-a">
                    <strong>A:</strong> {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Call to Action & Demo Booking Fold */}
      <section className="rh-section rh-cta-fold" id="demo">
        <div className="container">
          <div className="rh-demo-grid">
            <div className="rh-reveal">
              <span className="rh-eyebrow rh-eyebrow-light">Ready in 24 to 48 Hours</span>
              <h2>Ready to modernize your hospital operations?</h2>
              <p className="rh-cta-sub">
                Book a live 15-minute walkthrough and see how RayHMS works for your facility.
              </p>
              <div className="rh-cta-row">
                <a href="#demo-form-box" className="rh-btn rh-btn-teal rh-btn-lg">Book a Free Demo</a>
                <button
                  type="button"
                  onClick={() => openWhatsApp("Hi RayHMS team, I want to book a 15-minute walkthrough for my hospital.")}
                  className="rh-btn rh-btn-wa rh-btn-lg"
                >
                  Chat with Us on WhatsApp
                </button>
              </div>
              <div className="rh-contact-meta">
                <div><strong>WhatsApp Direct:</strong> {waDisplay}</div>
                <div><strong>Sales &amp; Onboarding Email:</strong> {salesEmail}</div>
                <div><strong>Deployment:</strong> Live Website + RayHMS Cloud in 24–48 Hours</div>
              </div>
            </div>

            <div className="rh-form-box rh-reveal" id="demo-form-box">
              {demoSubmitted ? (
                <div className="rh-form-success">
                  <div className="rh-success-icon">✓</div>
                  <h3>Demo Request Received!</h3>
                  <p>
                    Thank you, <strong>{demoSubmitted.name}</strong> ({demoSubmitted.hosp}). Your inquiry has been logged for <strong>{salesEmail}</strong> and our onboarding specialist will contact you shortly.
                  </p>
                  <button
                    type="button"
                    className="rh-btn rh-btn-wa"
                    onClick={() => openWhatsApp(`Hi RayHMS, I just submitted a demo request for ${demoSubmitted.hosp}.`)}
                  >
                    Connect Immediately on WhatsApp
                  </button>
                  <button
                    type="button"
                    className="rh-btn rh-btn-outline"
                    style={{ marginTop: 10 }}
                    onClick={() => setDemoSubmitted(null)}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit}>
                  <h3>Book Your Live 15-Minute Demo</h3>
                  <p>Connected directly to {salesEmail}</p>
                  <div className="rh-field">
                    <label>Hospital / Clinic Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. City Multi-Specialty Hospital"
                      value={demoHosp}
                      onChange={(e) => setDemoHosp(e.target.value)}
                    />
                  </div>
                  <div className="rh-form-row">
                    <div className="rh-field">
                      <label>Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. / Mr. / Ms."
                        value={demoName}
                        onChange={(e) => setDemoName(e.target.value)}
                      />
                    </div>
                    <div className="rh-field">
                      <label>Mobile / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={demoPhone}
                        onChange={(e) => setDemoPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="rh-form-row">
                    <div className="rh-field">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="director@yourhospital.com"
                        value={demoEmail}
                        onChange={(e) => setDemoEmail(e.target.value)}
                      />
                    </div>
                    <div className="rh-field">
                      <label>Select Suite</label>
                      <select value={demoPlan} onChange={(e) => setDemoPlan(e.target.value)}>
                        <option value="Clinic & OPD Suite (₹14,999/year)">Clinic &amp; OPD Suite (₹14,999/yr)</option>
                        <option value="Nursing Home Suite (₹29,999/year)">Nursing Home Suite (₹29,999/yr)</option>
                        <option value="Multi-Specialty Hospital Suite (₹49,999/year)">Multi-Specialty Suite (₹49,999/yr)</option>
                      </select>
                    </div>
                  </div>
                  <div className="rh-field">
                    <label>Notes / Bed Count (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. 20 beds, need custom website + GST pharmacy"
                      value={demoMessage}
                      onChange={(e) => setDemoMessage(e.target.value)}
                    />
                  </div>
                  <button type="submit" disabled={submitting} className="rh-btn rh-btn-primary rh-btn-full">
                    {submitting ? "Submitting Request..." : "Book Free 1-on-1 Demo"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <footer className="rh-footer">
        <div className="container">
          <div className="rh-footer-grid">
            <div>
              <div className="rh-brand-text rh-brand-footer">
                Ray<strong>HMS</strong>
              </div>
              <p>
                All-in-One Healthcare OS &amp; Branded Hospital Website platform built by{" "}
                <a href="https://raylancer.com" target="_blank" rel="noopener noreferrer">
                  Raylancer Services OPC Private Limited
                </a>.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#modules">Features &amp; Modules</a></li>
                <li><a href="#pricing">Transparent Pricing</a></li>
                <li><a href="#faq">Privacy Policy &amp; Security</a></li>
                <li><a href="#faq">Terms of Service</a></li>
                <li><a href="#demo">Contact Us</a></li>
                <li><a href="/admin">Admin Inquiry Panel</a></li>
              </ul>
            </div>

            <div>
              <h4>Contact &amp; Office</h4>
              <ul>
                <li>WhatsApp Direct: <button type="button" className="rh-link-btn" onClick={() => openWhatsApp("Hi RayHMS team")}>{waDisplay}</button></li>
                <li>Support &amp; Sales: <a href={`mailto:${salesEmail}`}>{salesEmail}</a></li>
                <li>Office: Lucknow &amp; Kanpur, Uttar Pradesh, India</li>
              </ul>
            </div>
          </div>

          <div className="rh-footer-bottom">
            <span>© {new Date().getFullYear()} RayHMS · Raylancer Services OPC Private Limited. All rights reserved.</span>
            <span>rayhms.com</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Chatbox */}
      <div className="rh-wa-wrap">
        {waOpen && (
          <div className="rh-wa-box" role="dialog" aria-label="WhatsApp Chatbox">
            <div className="rh-wa-head">
              <div>
                <strong>RayHMS Sales &amp; Onboarding</strong>
                <div style={{ fontSize: 11.5, opacity: 0.9 }}>{waDisplay} · Typically replies fast</div>
              </div>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                style={{ background: "transparent", border: 0, color: "#fff", fontSize: 18, cursor: "pointer" }}
                aria-label="Close WhatsApp chat"
              >
                ×
              </button>
            </div>
            <div className="rh-wa-body">
              <div className="rh-wa-msg">
                Hello! Ask us about your hospital website domain, Indian GST billing, or a 15-minute live walkthrough.
              </div>
              <div className="rh-wa-chips">
                <button type="button" className="rh-wa-chip" onClick={() => setWaText("I want to book a 15-minute live demo of RayHMS.")}>Book Live Demo</button>
                <button type="button" className="rh-wa-chip" onClick={() => setWaText("Share details on Clinic & Nursing Home pricing.")}>Pricing Details</button>
                <button type="button" className="rh-wa-chip" onClick={() => setWaText("We need a branded hospital website + GST HMS.")}>Website + HMS</button>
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
          aria-label="Open WhatsApp Chat"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-2.984-1.297-4.938-4.313-5.094-4.516-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.031-2.484.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.656.188.328.828 1.375 1.781 2.219 1.234 1.094 2.266 1.438 2.594 1.594.328.156.516.141.703-.078.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
          </svg>
        </button>
      </div>
    </>
  );
}
